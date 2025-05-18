from PIL import Image, ImageDraw
import random

# 创建小尺寸像素画 (16x16)
img_small = Image.new('RGB', (16, 16), color=(255, 255, 255))
draw = ImageDraw.Draw(img_small)

# 使用8种颜色
colors = [
    (255, 0, 0),    # 红
    (0, 255, 0),    # 绿
    (0, 0, 255),    # 蓝
    (255, 255, 0),  # 黄
    (255, 0, 255),  # 紫
    (0, 255, 255),  # 青
    (128, 128, 128),# 灰
    (0, 0, 0)       # 黑
]

# 绘制简单的笑脸像素画
# 背景
for y in range(16):
    for x in range(16):
        if 3 <= x < 13 and 3 <= y < 13:
            draw.point((x, y), fill=colors[3])  # 黄色面部

# 眼睛
draw.point((6, 6), fill=colors[7])  # 左眼
draw.point((9, 6), fill=colors[7])  # 右眼

# 嘴巴
for x in range(6, 10):
    draw.point((x, 9), fill=colors[7])
draw.point((5, 8), fill=colors[7])
draw.point((10, 8), fill=colors[7])

# 轮廓
for x in range(3, 13):
    draw.point((x, 3), fill=colors[0])  # 上边
    draw.point((x, 12), fill=colors[0])  # 下边
for y in range(3, 13):
    draw.point((3, y), fill=colors[0])  # 左边
    draw.point((12, y), fill=colors[0])  # 右边

img_small.save('StudentShow/public/image/pixel-example-small.png')
print('小尺寸像素画已保存') 