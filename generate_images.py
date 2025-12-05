#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
生成新闻类别图片
"""

from PIL import Image, ImageDraw, ImageFont
import os

# 创建图片目录
os.makedirs('images', exist_ok=True)

# 定义类别和颜色
categories = [
    {'name': 'tech', 'label': '科技', 'colors': [('#66', '7e', 'ea'), ('#76', '4b', 'a2')]},
    {'name': 'society', 'label': '社会', 'colors': [('#f0', '93', 'fb'), ('#f5', '57', '6c')]},
    {'name': 'science', 'label': '科学', 'colors': [('#4f', 'ac', 'fe'), ('#00', 'f2', 'fe')]},
    {'name': 'economy', 'label': '经济', 'colors': [('#43', 'e9', '7b'), ('#38', 'f9', 'd7')]},
    {'name': 'animal', 'label': '动物', 'colors': [('#fa', '70', '9a'), ('#fe', 'e1', '40')]},
    {'name': 'health', 'label': '健康', 'colors': [('#30', 'cf', 'd0'), ('#33', '08', '67')]},
    {'name': 'mystery', 'label': '神秘', 'colors': [('#a8', 'ed', 'ea'), ('#fe', 'd6', 'e3')]},
    {'name': 'entertainment', 'label': '娱乐', 'colors': [('#ff', '9a', '9e'), ('#fe', 'cf', 'ef')]},
    {'name': 'history', 'label': '历史', 'colors': [('#ff', 'ec', 'd2'), ('#fc', 'b6', '9f')]},
    {'name': 'nature', 'label': '自然', 'colors': [('#08', 'ae', 'ea'), ('#2a', 'f5', '98')]},
    {'name': 'achievement', 'label': '成就', 'colors': [('#ff', 'd8', '9b'), ('#19', '54', '7b')]},
    {'name': 'food', 'label': '美食', 'colors': [('#f6', 'd3', '65'), ('#fd', 'a0', '85')]},
    {'name': 'work', 'label': '工作', 'colors': [('#a1', 'c4', 'fd'), ('#c2', 'e9', 'fb')]},
    {'name': 'festival', 'label': '节日', 'colors': [('#fb', 'c2', 'eb'), ('#a6', 'c1', 'ee')]},
    {'name': 'weather', 'label': '天气', 'colors': [('#84', 'fa', 'b0'), ('#8f', 'd3', 'f4')]}
]

def hex_to_rgb(color_parts):
    """将分割的十六进制颜色转换为RGB"""
    return tuple(int(c.replace('#', ''), 16) for c in color_parts)

# 为每个类别生成3张图片
for cat in categories:
    for i in range(1, 4):
        # 创建图片
        img = Image.new('RGB', (400, 300))
        draw = ImageDraw.Draw(img)

        # 绘制渐变背景
        color1 = hex_to_rgb(cat['colors'][0])
        color2 = hex_to_rgb(cat['colors'][1])

        for y in range(300):
            ratio = y / 300
            r = int(color1[0] * (1 - ratio) + color2[0] * ratio)
            g = int(color1[1] * (1 - ratio) + color2[1] * ratio)
            b = int(color1[2] * (1 - ratio) + color2[2] * ratio)
            draw.rectangle([(0, y), (400, y + 1)], fill=(r, g, b))

        # 添加装饰图案
        import random
        random.seed(i * 100 + ord(cat['name'][0]))
        for _ in range(15):
            x = random.randint(0, 400)
            y = random.randint(0, 300)
            size = random.randint(10, 40)
            draw.ellipse([(x - size, y - size), (x + size, y + size)],
                        fill=(255, 255, 255, 30))

        # 添加文字 - 使用内置字体
        try:
            font = ImageFont.truetype("msyh.ttc", 60)  # 微软雅黑
            font_small = ImageFont.truetype("msyh.ttc", 30)
        except:
            font = ImageFont.load_default()
            font_small = ImageFont.load_default()

        # 绘制半透明背景
        draw.rectangle([(50, 110), (350, 190)], fill=(255, 255, 255, 180))

        # 绘制文字
        text = cat['label']
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        x = (400 - text_width) // 2
        y = 150 - text_height // 2
        draw.text((x, y), text, fill=(50, 50, 50), font=font)

        # 保存图片
        filename = f'images/{cat["name"]}-{i}.jpg'
        img.save(filename, 'JPEG', quality=90)
        print(f'Generated: {filename}')

print(f'\n所有图片已生成到 images 目录！共 {len(categories) * 3} 张图片。')
