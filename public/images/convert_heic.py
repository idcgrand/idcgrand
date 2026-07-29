import os
import glob
from PIL import Image
import pillow_heif

def convert_heic_to_jpg(directory):
    # Register HEIF opener with Pillow
    pillow_heif.register_heif_opener()
    
    # Recursively find all .heic files
    heic_files = glob.glob(os.path.join(directory, '**/*.heic'), recursive=True)
    
    print(f"Found {len(heic_files)} HEIC files in {directory}.")
    
    for file_path in heic_files:
        try:
            print(f"Converting: {file_path}")
            # Open the HEIC file
            image = Image.open(file_path)
            
            # Create a new filename with .jpg extension
            jpg_file_path = os.path.splitext(file_path)[0] + '.jpg'
            
            # Save as JPG
            image.convert("RGB").save(jpg_file_path, "JPEG", quality=85)
            print(f"Success: saved to {jpg_file_path}")
        except Exception as e:
            print(f"Failed to convert {file_path}: {e}")

if __name__ == "__main__":
    target_directory = r"c:\Users\Prajwal\Desktop\IDC\public\images"
    convert_heic_to_jpg(target_directory)
    print("Conversion finished.")
