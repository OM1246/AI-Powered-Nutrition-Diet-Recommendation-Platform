import kagglehub
import shutil
import os
import glob

# Download latest version
print("Downloading dataset...")
path = kagglehub.dataset_download("utsavdey1410/food-nutrition-dataset")

print("Dataset downloaded to:", path)

# Target directory
target_dir = os.path.dirname(os.path.abspath(__file__))
print("Target directory:", target_dir)

# Find the csv file in the downloaded path
csv_files = glob.glob(os.path.join(path, "*.csv"))

if csv_files:
    source_file = csv_files[0]
    file_name = os.path.basename(source_file)
    destination = os.path.join(target_dir, "food.csv") # Renaming to simple food.csv
    
    print(f"Moving {source_file} to {destination}")
    shutil.copy(source_file, destination)
    print("Download and setup complete.")
else:
    print("No CSV file found in the downloaded dataset.")
