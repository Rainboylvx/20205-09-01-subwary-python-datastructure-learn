from PIL import Image, ImageDraw
import random
import math

# 创建大尺寸像素画 (64x64)
img_large = Image.new('RGB', (64, 64), color=(255, 255, 255))
draw = ImageDraw.Draw(img_large)

# 生成32种颜色
colors = []
# 基础颜色
base_colors = [
    (255, 0, 0),    # 红
    (0, 255, 0),    # 绿
    (0, 0, 255),    # 蓝
    (255, 255, 0),  # 黄
    (255, 0, 255),  # 紫
    (0, 255, 255),  # 青
    (255, 128, 0),  # 橙
    (128, 0, 255)   # 紫蓝
]

# 从基础颜色生成衍生色
for base in base_colors:
    colors.append(base)
    # 添加50%亮度版本
    colors.append((int(base[0]/2), int(base[1]/2), int(base[2]/2)))
    # 添加25%亮度版本
    colors.append((int(base[0]/4), int(base[1]/4), int(base[2]/4)))
    # 添加75%亮度版本
    colors.append((min(255, int(base[0]*0.75)), min(255, int(base[1]*0.75)), min(255, int(base[2]*0.75))))

# 绘制风景像素画
# 天空
for y in range(32):
    sky_color_idx = 5  # 青色为基础
    intensity = 1.0 - (y / 32) * 0.5  # 从上到下渐变
    sky_color = (
        int(colors[sky_color_idx][0] * intensity),
        int(colors[sky_color_idx][1] * intensity),
        int(colors[sky_color_idx][2] * intensity)
    )
    for x in range(64):
        draw.point((x, y), fill=sky_color)

# 地面
for y in range(32, 64):
    for x in range(64):
        if y < 40:  # 草地
            draw.point((x, y), fill=colors[1])  # 绿色
        else:  # 泥土
            draw.point((x, y), fill=colors[10])  # 棕色 (暗红)

# 太阳
sun_radius = 6
sun_x, sun_y = 48, 10
for y in range(sun_y - sun_radius, sun_y + sun_radius + 1):
    for x in range(sun_x - sun_radius, sun_x + sun_radius + 1):
        if 0 <= x < 64 and 0 <= y < 64:
            dist = math.sqrt((x - sun_x) ** 2 + (y - sun_y) ** 2)
            if dist <= sun_radius:
                draw.point((x, y), fill=colors[3])  # 黄色

# 房子
house_x, house_y = 20, 30
house_width, house_height = 16, 18
# 房屋主体
for y in range(house_y, house_y + house_height):
    for x in range(house_x, house_x + house_width):
        if y >= house_y + 5:  # 房子主体
            draw.point((x, y), fill=colors[6])  # 橙色(墙)
        
# 屋顶
roof_height = 5
for roof_row in range(roof_height):
    roof_width = house_width - 2 * roof_row
    roof_x = house_x + roof_row
    for x in range(roof_x, roof_x + roof_width):
        draw.point((x, house_y + roof_row), fill=colors[0])  # 红色屋顶

# 门
door_x, door_y = house_x + 6, house_y + 11
door_width, door_height = 4, 7
for y in range(door_y, door_y + door_height):
    for x in range(door_x, door_x + door_width):
        draw.point((x, y), fill=colors[8])  # 深蓝色门

# 窗户
window_size = 3
window_x1, window_y = house_x + 3, house_y + 8
for y in range(window_y, window_y + window_size):
    for x in range(window_x1, window_x1 + window_size):
        draw.point((x, y), fill=colors[5])  # 青色窗户

window_x2 = house_x + house_width - window_size - 3
for y in range(window_y, window_y + window_size):
    for x in range(window_x2, window_x2 + window_size):
        draw.point((x, y), fill=colors[5])  # 青色窗户

# 保存图像
img_large.save('StudentShow/public/image/pixel-example-large.png')
print('大尺寸像素画已保存') 