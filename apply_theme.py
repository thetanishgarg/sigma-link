
import os
import glob

pages_dir = '/Users/tanish/Documents/iit ropar/src/pages'
css_files = glob.glob(os.path.join(pages_dir, '*.module.css'))

replacements = {
    'background: #fff;': 'background: #1a1a1a;',
    'background: #ffffff;': 'background: #1a1a1a;',
    'background-color: #fff;': 'background-color: #1a1a1a;',
    'background-color: #ffffff;': 'background-color: #1a1a1a;',
    'color: #666;': 'color: #a1a1aa;',
    'color: #1a1a1a;': 'color: #ffffff;',
    'color: #000;': 'color: #ffffff;',
    'color: #000000;': 'color: #ffffff;',
    'border: 1px solid #e5e5e5;': 'border: 1px solid #333;',
    'border-bottom: 1px solid #f0f0f0;': 'border-bottom: 1px solid #333;',
    'background: #fdf8ff;': 'background: #2e1065;', # Dark purple for light purple bg
    'background: #f5f5f5;': 'background: #000;',
    'background: #f8f9fa;': 'background: #000;',
    'color: #888;': 'color: #a1a1aa;',
    'border: 2px solid #e5e5e5;': 'border: 2px solid #333;',
    'background: #f9f9f9;': 'background: #111;',
}

for file_path in css_files:
    with open(file_path, 'r') as f:
        content = f.read()
    
    original_content = content
    for old, new in replacements.items():
        content = content.replace(old, new)
    
    # Specific adjustment for "Dashboard.module.css" to avoid double darkening if I already edited it manually
    # But I already edited it. The script might re-replace if I used tokens provided in replacements list.
    # E.g. I used 'background: #1a1a1a;' in Dashboard. If I replace '#1a1a1a' with something else? No, my replacements target #fff.
    # So it should be safe for already updated files (they won't match #fff).
    
    if content != original_content:
        print(f"Updating {os.path.basename(file_path)}")
        with open(file_path, 'w') as f:
            f.write(content)
