# 实时 3D 转像素 ARPG 渲染拆解与 Godot 4.7 实机复现

> **核心结论**：推文中看似“极度丝滑的像素 3D 动作”，本质并非传统手绘帧动画，也不是把 3D 烘焙成 2D 序列帧（Sprite Sheet），而是**实时 3D 骨骼与布料模型 + 低分辨率像素化渲染目标（Low-Res SubViewport）+ 动态光影与后处理着色器**的组合。

- **日期**：2026.12.08
- **标签**：图形与渲染 / Godot 4.7
- **参考影像来源**：[`x.com/Medivhus/status/2129603361196376347`](https://x.com/Medivhus/status/2129603361196376347)
- **实机验证环境**：Godot Engine `4.7.2.stable`（Vulkan Forward+ · RTX 4060）

---

## I. 现象考证：为什么这段像素 3D 动作看起来如此流畅？

### 1. 推文背后的实际制作管线

从 `@Medivhus` 主页动态与其在浏览器游戏平台 **Spawn.co** 上公开的工具链，可以完整还原出这段暗黑风 ARPG **《Shattered Earth: Corruption》** 的渲染与动画管线：

- **底层引擎**：作品正迁移至 Spawn.co 自研的新一代 WebGPU 2D/3D 渲染引擎 **Lume**，原生支持实时动态光照、阴影、脚本材质与自定义 Shader。
- **实时 3D 骨骼与装备系统（BodyWorks）**：作者使用自己编写的 Blender 角色管线工具 **BodyWorks**，将带骨骼绑定的 **3D 人形 `.glb` 模型** 拆分为皮肤遮罩层（T0）、服装笼（T1）、装备槽位（T2）与分部位碰撞胶囊直接导入引擎实时驱动，并在同日新增了**披风槽位（cape slot）**与**手持武器槽位（支持 FK 正向动力学握持）**。
- **放弃 Sprite Sheet 路线**：作者在关于升华形态重做的开发日志中明确提到，切回序列帧表单（*"The transform into sheet just doesn't play well"*）的手感与穿戴兼容性不理想，因此改为在角色上直接叠加**实时 3D 披风**。

### 2. 画面中可一眼辨识的“实时 3D + 像素化”特征

1. **60fps 连续运动与真实透视**：角色奔跑、披风飘动、地面金色法阵旋转展开均保持 30–60fps 的连续插值；箱子、火盆、石柱与地面圆环存在明显的 3/4 俯视角 3D 透视缩近。
2. **粗像素网格上的边缘游走（Pixel Shimmer / Crawling）**：当 3D 模型轮廓、布料边缘与旋转符文跨越低分辨率像素网格时，边缘像素会出现细微的重采样闪烁——这是**实时 3D 光栅化到低分辨率缓冲**最典型的特征。
3. **实时动态光影与后处理分层**：角色与地牢道具投射实时长阴影，火盆与金色法阵的动态暖光实时照亮披风与石砖；克制的 Bloom 辉光与锐利的白色 `+` 十字星芒粒子叠在像素化场景上，拉高了整体暗黑氛围。

### 3. 两种主流“3D 转像素”路线对比

| 技术路线 | 核心原理 | 优势与局限 |
| :--- | :--- | :--- |
| **实时 3D 像素化渲染**<br>（推文与本文复现路线） | 3D 骨骼/布料实时渲染至低分辨率 `SubViewport` / `RenderTexture`（关闭抗锯齿，`Nearest` 放大），叠加色阶量化、抖动、Bloom 与可选深度/法线描边 | **动作 60fps 极度丝滑**、天然支持 360° 转向、实时换装、动态光影与物理披风；缺点是透视模式下边缘易产生像素游走（正交相机下可用 Texel Snapping 消除） |
| **3D 预渲染转 2D 序列帧**<br>（如《死亡细胞》路线） | 在 Blender 中制作 3D 动画，按固定帧率（如 8–12fps）与固定方向烘焙为像素 Sprite Sheet，常附带法线贴图用于 2D 动态打光 | 像素簇最干净稳定、最接近纯手绘观感；但朝向与帧率受限，自由换装、实时布料物理与任意视角不如实时 3D 灵活 |

---

## II. Godot 4.7.2 实机复现：低分辨率 3D 像素渲染管线

为了直观验证“底层极简 3D 模型如何在像素化管线里完成质变”，我们在本地 **Godot 4.7.2（Forward+）** 中零外部美术资源搭建了可实时切换参数的实验 Demo，整体渲染数据流如下：

```text
[3D 骨骼主角 + 6×8 Verlet 实时布料披风 + 暗黑地牢 & 动态光源]
                          │
                          ▼
  ┌────────────────────────────────────────────────┐
  │ Low-Res SubViewport (如 370×208, 无 MSAA/TAA)   │
  │   ├─ Opaque Pass: 地牢石砖 / 角色 / 实时阴影     │
  │   ├─ Depth+Normal 3D 描边全屏片 (priority = -10) │
  │   ├─ Transparent Pass: 金色符文法阵 & '+' 星芒    │
  │   └─ ACES Filmic + Screen HDR Bloom            │
  └────────────────────────────────────────────────┘
                          │  TEXTURE_FILTER_NEAREST
                          ▼
  [Full-Screen TextureRect + 正交亚像素 Texel Snap 偏移]
                          │
                          ▼
  [pixel_post.gdshader: 色阶量化 + Bayer 4×4 抖动 + 暗角]
```

### 1. 关闭抗锯齿与低分辨率 SubViewport 配置

像素化渲染的第一原则是**严禁任何亚像素平滑**。在 `project.godot` 与 `SubViewport` 节点上同时关闭 `MSAA`、`FXAA`、`TAA` 与 `Debanding`，并将输出 `TextureRect` 的采样模式设为 `TEXTURE_FILTER_NEAREST`：

```gdscript
_viewport = SubViewport.new()
_viewport.size = Vector2i(370, 208) # 按窗口纵横比动态计算
_viewport.msaa_3d = Viewport.MSAA_DISABLED
_viewport.screen_space_aa = Viewport.SCREEN_SPACE_AA_DISABLED
_viewport.use_taa = false
_viewport.use_debanding = false
_viewport.canvas_item_default_texture_filter = Viewport.DEFAULT_CANVAS_ITEM_TEXTURE_FILTER_NEAREST

_display_rect = TextureRect.new()
_display_rect.texture = _viewport.get_texture()
_display_rect.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
```

### 2. 正交相机 Texel Snapping（解决镜头平移像素闪烁）

推文原片采用**斜 3/4 透视相机**，保留了 3D 景深与自然的像素边缘游走。若项目希望在镜头丝滑跟随（60fps）的同时让地面石砖与静态物体**像素完全锁死不闪烁**，可切换至正交相机并配合**亚像素 Texel Snapping**：

1. 给 `SubViewport` 四周多留 `2 px` 冗余边距（`base_w + 2`, `base_h + 2`）。
2. 将平滑追踪后的相机坐标投影到相机局部基 $(\mathbf{x}, \mathbf{y}, \mathbf{z})$，按单像素对应的世界尺寸 $s_{\text{texel}} = \text{cam.size} / H_{\text{vp}}$ 向下对齐：
   $$x_{\text{snap}} = \left\lfloor \frac{\mathbf{p} \cdot \mathbf{x}}{s_{\text{texel}}} \right\rfloor s_{\text{texel}}, \qquad \varepsilon_x = \frac{\mathbf{p} \cdot \mathbf{x} - x_{\text{snap}}}{s_{\text{texel}}} \in [0, 1)$$
3. 把 3D 相机放到对齐后的整数像素格点，再将外层全屏 `TextureRect` 在屏幕像素空间反向平移 $(-\varepsilon_x \cdot k,\; +\varepsilon_y \cdot k)$（其中 $k$ 为放大倍率）。

```gdscript
if use_ortho_snap and pixel_height > 0:
    var px_scale: float = win_size.y / float(pixel_height)
    var texel_world: float = _camera.size / float(_viewport.size.y)
    var b: Basis = _camera.global_transform.basis
    var lx: float = smooth_cam_pos.dot(b.x)
    var ly: float = smooth_cam_pos.dot(b.y)
    var lz: float = smooth_cam_pos.dot(b.z)
    var sx: float = floor(lx / texel_world) * texel_world
    var sy: float = floor(ly / texel_world) * texel_world
    var err_x: float = (lx - sx) / texel_world
    var err_y: float = (ly - sy) / texel_world
    _camera.global_position = b.x * sx + b.y * sy + b.z * lz
    _display_rect.position = Vector2(-px_scale - err_x * px_scale, -px_scale + err_y * px_scale)
```

### 3. 色阶量化与 Bayer 4×4 有序抖动（`pixel_post.gdshader`）

纯降分辨率后的 3D 光照渐变往往仍过于“现代平滑”。在 `TextureRect` 上叠加 4×4 Bayer 有序抖动与色阶量化，同时**按亮度保护高光自发光像素**，既能压出复古像素的色块颗粒，又不会让金色法阵和火盆火焰发脏：

```glsl
shader_type canvas_item;

uniform bool enable_quantize = true;
uniform float color_steps : hint_range(4.0, 64.0) = 24.0;
uniform float dither_strength : hint_range(0.0, 1.0) = 0.22;
uniform vec2 tex_pixel_size = vec2(370.0, 208.0);

float bayer4(ivec2 p) {
    int idx = (p.y & 3) * 4 + (p.x & 3);
    const float m[16] = float[16](
        0.0,  8.0,  2.0, 10.0,
        12.0, 4.0, 14.0,  6.0,
        3.0, 11.0,  1.0,  9.0,
        15.0, 7.0, 13.0,  5.0
    );
    return (m[idx] / 16.0) - 0.5;
}

void fragment() {
    vec4 col = texture(TEXTURE, UV);
    vec3 rgb = col.rgb;
    if (enable_quantize) {
        ivec2 pix = ivec2(floor(UV * tex_pixel_size));
        float d = bayer4(pix) * dither_strength / color_steps;
        float luma = dot(rgb, vec3(0.299, 0.587, 0.114));
        float protect = smoothstep(0.85, 1.3, luma);
        vec3 q = floor((rgb + d) * color_steps + 0.5) / color_steps;
        rgb = mix(q, rgb, protect * 0.65);
    }
    COLOR = vec4(max(rgb, vec3(0.0)), col.a);
}
```

### 4. 可选 3D 深度/法线像素描边（兼容 Godot 4 Reverse-Z）

推文原片本身不画黑线，完全靠强对比动态光照区分剪影；为了便于实验对比，Demo 同时提供可热键开关的 3D 空间描边 Shader（挂载在相机前的全屏 `QuadMesh`）：利用 `INV_PROJECTION_MATRIX` 直接还原 Godot 4 Reverse-Z 的线性视空间深度，深度突变处压暗剪影外轮廓，法线凸折痕处提亮 1px 棱角高光：

```glsl
float get_linear_depth(vec2 uv, mat4 inv_proj) {
    float d = texture(depth_texture, uv).r;
    vec3 ndc = vec3(uv * 2.0 - 1.0, d);
    vec4 view = inv_proj * vec4(ndc, 1.0);
    view.xyz /= view.w;
    return -view.z;
}
```

---

## III. 丝滑动作的灵魂：60fps 骨骼插值 + 实时 Verlet 布料披风

只降分辨率并不够——推文里最具辨识度的，是暗黑角色肩头那条随跑动与法阵气流翻飞的**金色披风**。在 Demo 中我们用纯代码构建了一套 **6×8 网格的实时 Verlet 积分披风**：

$$\mathbf{x}_{t+\Delta t} = \mathbf{x}_t + \gamma(\mathbf{x}_t - \mathbf{x}_{t-\Delta t}) + \left(\mathbf{g} + \mathbf{f}_{\text{wind}} + \mathbf{f}_{\text{updraft}}\right)\Delta t^2$$

- **顶行锚定**：第 0 行质点绑定到角色左右肩部的 3D 挂点节点，随跑动俯仰和转身自动牵引。
- **风场与法阵上升气流**：结合角色移动速度、正弦行波风扰动以及触发金色法阵时的强上升气流（`ascend_boost`），让披风在静止、急转与施法时拥有完全不同的飘动姿态。
- **4 轮距离约束 + 躯干胶囊防穿模**：每帧执行 4 次结构距离约束迭代，并将自由质点推出角色胸背圆柱/胶囊外，避免急停或倒跑时布料穿插身体。
- **60 FPS vs 12 FPS 实时抽帧对比**：Demo 内置热键 `F`，可将骨骼与披风网格的视觉更新锁定到 12 FPS（同时保持相机与位移 60 FPS）。一键切换即可直观体会：**高帧率连续骨骼与次级物理惯性，才是“像素 3D 显得格外流畅”的真正原因**。

---

## IV. 实机渲染对比（Godot 4.7.2 Forward+）

以下三张截图均来自本地 Godot 4.7.2 同一场景的实机捕捉：

### 1. 默认 `208p` 像素化渲染（3/4 透视 + Bayer 抖动 + HDR 辉光）

![208p 像素化渲染实机效果](../assets/pixel-3d-arpg/pixel-208p.png)

### 2. 同帧切换 `Native HD` 原生 3D 对照

![Native HD 原生 3D 底层对照](../assets/pixel-3d-arpg/native-hd.png)

> 对比上面两张图可以直观看到：底层 3D 资产仅仅是极简方块关节主角、程序化像素贴图木箱酒桶与 6×8 布料网格，一旦经过 `370×208` 低分辨率光栅化、Nearest 放大、动态暖光与克制的辉光处理，立刻呈现出高完成度的暗黑像素 ARPG 质感。

### 3. 正交相机 `Texel Snapping` + 3D 深度/法线描边开启

![正交 Texel Snapping 与 3D 深度法线描边](../assets/pixel-3d-arpg/ortho-outline.png)

---

## V. 实机调试踩坑记录与工程清单

在 Godot 4.7.2 上从零跑通整套管线并做自动化截图自检时，踩过四个极具代表性的工程坑，整理备查：

| 坑点现象 | 根因分析 | 实测有效解法 |
| :--- | :--- | :--- |
| **金色法阵与火盆过曝成刺眼白团** | `GLOW_BLEND_MODE_ADDITIVE` 叠加高 `intensity (3.4)` 与高 `OmniLight3D (7.2)`，在低分辨率下把暗色石砖与符文线条全冲成纯白 | 将 `glow_blend_mode` 改为 `SCREEN`，收紧 `glow_intensity = 0.36` / `glow_bloom = 0.06` / `glow_hdr_threshold = 1.18`，法阵 `intensity` 压到 `1.45`、减弱中心底光洗白，符文与 `+` 星芒立刻清晰锐利 |
| **开启 3D 描边后，透明法阵与 `+` 粒子凭空消失** | `pixel_outline_3d.gdshader` 采样 `hint_screen_texture`（仅含 Opaque Pass）并输出 `ALPHA = 1.0` 全屏片，默认 `render_priority = 0` 会覆盖后续透明物体 | 将描边材质设为 `render_priority = -10`，金色法阵与 `+` 粒子材质设为 `render_priority = 5 / 6`，确保透明发光特效稳定叠在描边后的不透明世界之上 |
| **CLI 首次直接运行报 `class_name` 找不到类型** | 新建项目尚未被 Godot Editor 扫描导入，`.godot/global_script_class_cache.cfg` 尚未生成，全局 `class_name` 无法解析 | 在脚本内部改用显式 `const Foo = preload("res://scripts/foo.gd")`，确保项目无论是编辑器打开还是命令行冷启动都能零依赖运行 |
| **退出程序时报错 `1 RID of type Texture leaked`** | `Input.set_custom_mouse_cursor(image_texture)` 持有的动态 `ImageTexture` 引用活到 `RenderingServer` 销毁之后 | 在主节点 `_exit_tree()` 中显式调用 `Input.set_custom_mouse_cursor(null)` 释放自定义像素光标纹理，实现退出零报错零泄漏 |
