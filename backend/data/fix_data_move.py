import kagglehub
import shutil
import os
import glob

print("Checking dataset path...")
path = kagglehub.dataset_download("utsavdey1410/food-nutrition-dataset")
print(f"Base path: {path}")

# Check inside 'FINAL FOOD DATASET'
nested_path = os.path.join(path, "FINAL FOOD DATASET")
if os.path.exists(nested_path):
    print(f"Found nested directory: {nested_path}")
    search_path = nested_path
else:
    search_path = path

# Find csv
csv_files = glob.glob(os.path.join(search_path, "*.csv"))
if not csv_files:
    # Try recursive
    csv_files = glob.glob(os.path.join(path, "**/*.csv"), recursive=True)

target_dir = os.path.dirname(os.path.abspath(__file__))

if csv_files:
    source_file = csv_files[0]
    print(f"Found CSV: {source_file}")
    destination = os.path.join(target_dir, "food.csv")
    shutil.copy(source_file, destination)
    print(f"Success! Moved to {destination}")
else:
    print("STILL NO CSV FOUND. Listing all files in recursve path:")
    for root, dirs, files in os.walk(path):
        for file in files:
            print(os.path.join(root, file))
