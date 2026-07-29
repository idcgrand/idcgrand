"""
Image compression script for IDC Grand website.
Compresses all JPG images in public/images while preserving quality.
Run: python compress_images.py
"""

import os
from PIL import Image

SOURCE_DIR = os.path.join(os.path.dirname(__file__), 'public', 'images')
MAX_WIDTH = 1600  # Max width in pixels — enough for full-width displays
QUALITY = 78      # JPEG quality (78 is a good balance of size/quality)

def compress_images(source_dir):
    count = 0
    saved_bytes = 0

    for root, dirs, files in os.walk(source_dir):
        for filename in files:
            if filename.lower().endswith(('.jpg', '.jpeg')) and not filename.endswith('_orig.jpg'):
                filepath = os.path.join(root, filename)
                original_size = os.path.getsize(filepath)

                try:
                    with Image.open(filepath) as img:
                        # Convert to RGB if needed (remove alpha)
                        if img.mode in ('RGBA', 'P', 'LA'):
                            img = img.convert('RGB')

                        # Resize if wider than MAX_WIDTH
                        if img.width > MAX_WIDTH:
                            ratio = MAX_WIDTH / img.width
                            new_height = int(img.height * ratio)
                            img = img.resize((MAX_WIDTH, new_height), Image.LANCZOS)

                        # Save compressed image back in place
                        img.save(filepath, 'JPEG', quality=QUALITY, optimize=True, progressive=True)

                    new_size = os.path.getsize(filepath)
                    reduction = original_size - new_size
                    saved_bytes += reduction
                    count += 1
                    print(f"  OK {filename}: {original_size//1024}KB -> {new_size//1024}KB (saved {reduction//1024}KB)")

                except Exception as e:
                    print(f"  ERR {filename}: {e}")

    print(f"\nDone! Compressed {count} images. Total saved: {saved_bytes//1024}KB ({saved_bytes//1024//1024:.1f} MB)")

if __name__ == '__main__':
    print(f"Compressing images in: {SOURCE_DIR}\n")
    compress_images(SOURCE_DIR)
