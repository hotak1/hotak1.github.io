#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
MAISON HOTAK1 — Website Content, Photo, Favicon & GitHub Publisher Tool
Run this script anytime with:
    python manage_website.py
"""

import os
import re
import json
import shutil
import base64
import urllib.request
import tkinter as tk
from tkinter import ttk, messagebox, filedialog

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
INDEX_PATH = os.path.join(BASE_DIR, "index.html")
APP_JS_PATH = os.path.join(BASE_DIR, "app.js")
FAVICON_PATH = os.path.join(BASE_DIR, "favicon.svg")
CONFIG_JSON_PATH = os.path.join(BASE_DIR, "site_data.json")


def load_products_from_js():
    """Extract PRODUCTS array from app.js or site_data.json."""
    if os.path.exists(CONFIG_JSON_PATH):
        try:
            with open(CONFIG_JSON_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass

    default_data = {
        "brand_name": "CASA CELADON",
        "logo_emblem": "CC",
        "tagline": "PARIS · BRUSSELS · AMSTERDAM",
        "hero_title": "Fine Eastern Antiquities, Curated for European Interiors",
        "hero_desc": "Casa Celadon bridges historical imperial kilns and contemporary European living. Discover certified Yixing stoneware, Song Dynasty celadon, couture mulberry silks, and rare botanical incense—delivered duty-paid to Brussels, Paris, Amsterdam, Berlin, and London.",
        "hero_image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80",
        "favicon_text": "CC",
        "favicon_bg": "#0f1115",
        "favicon_gold": "#c8a96a",
        "github_repo": "hotak1/hotak1.github.io",
        "github_token": "",
        "products": [
            {
                "id": 1,
                "name": "Master Lin Handcrafted Yixing Zisha Stoneware Teapot (Xishi · 200ml)",
                "category": "tea",
                "basePriceEUR": 185.00,
                "rating": 4.9,
                "reviews": 84,
                "image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=700&auto=format&fit=crop&q=80",
                "tag": "Lot N° 01 · Masterpiece"
            },
            {
                "id": 2,
                "name": "Song Dynasty Longquan Celadon Gaiwan & Tasting Cups Service",
                "category": "tea",
                "basePriceEUR": 110.00,
                "rating": 4.8,
                "reviews": 62,
                "image": "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=700&auto=format&fit=crop&q=80",
                "tag": "Plum-Green Glaze"
            },
            {
                "id": 3,
                "name": "100% Raw Mulberry Silk Double-Sided Suzhou Embroidered Shawl",
                "category": "silk",
                "basePriceEUR": 145.00,
                "rating": 5.0,
                "reviews": 97,
                "image": "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=700&auto=format&fit=crop&q=80",
                "tag": "Couture Silk"
            },
            {
                "id": 4,
                "name": "Wild Hainan Botanical Agarwood Incense & Patinated Bronze Censer",
                "category": "incense",
                "basePriceEUR": 78.00,
                "rating": 4.9,
                "reviews": 53,
                "image": "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=700&auto=format&fit=crop&q=80",
                "tag": "Atelier Ritual"
            },
            {
                "id": 5,
                "name": "Jingdezhen Hand-Painted Cobalt Blue & White Porcelain Baluster Vase",
                "category": "tea",
                "basePriceEUR": 240.00,
                "rating": 4.9,
                "reviews": 38,
                "image": "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?w=700&auto=format&fit=crop&q=80",
                "tag": "Imperial Kiln"
            },
            {
                "id": 6,
                "name": "Heavyweight 30-Momme Mulberry Silk Jacquard Lounge Kimono",
                "category": "silk",
                "basePriceEUR": 220.00,
                "rating": 4.7,
                "reviews": 41,
                "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&auto=format&fit=crop&q=80",
                "tag": "Haute Soie"
            },
            {
                "id": 7,
                "name": "Carved Hetian Nephrite Celadon-Jade Tasting Cup (With Certificate)",
                "category": "tea",
                "basePriceEUR": 320.00,
                "rating": 5.0,
                "reviews": 29,
                "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&auto=format&fit=crop&q=80",
                "tag": "Certified Nephrite"
            },
            {
                "id": 8,
                "name": "Scholar's Studio Four Treasures Set (Pine-Soot Ink, Duan Inkstone & Brushes)",
                "category": "calligraphy",
                "basePriceEUR": 95.00,
                "rating": 4.8,
                "reviews": 64,
                "image": "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=700&auto=format&fit=crop&q=80",
                "tag": "Cabinet Edition"
            },
            {
                "id": 9,
                "name": "Raw Ore Dahongpao Vermilion Clay Shipiao Teapot (Calligraphy Engraved)",
                "category": "tea",
                "basePriceEUR": 215.00,
                "rating": 4.9,
                "reviews": 46,
                "image": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=700&auto=format&fit=crop&q=80",
                "tag": "Rare Ore Clay"
            },
            {
                "id": 10,
                "name": "Aged Mysore-Style Sandalwood Coils with Celadon Lotus Burner",
                "category": "incense",
                "basePriceEUR": 65.00,
                "rating": 4.8,
                "reviews": 58,
                "image": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&auto=format&fit=crop&q=80",
                "tag": "Pure Botanicals"
            },
            {
                "id": 11,
                "name": "Hand-Spun Raw Mulberry Silk Pillowcase Pair (Champagne Ivory)",
                "category": "silk",
                "basePriceEUR": 130.00,
                "rating": 4.9,
                "reviews": 73,
                "image": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=700&auto=format&fit=crop&q=80",
                "tag": "22-Momme Silk"
            },
            {
                "id": 12,
                "name": "Song Ru-Kiln Sky-Blue Crackle Glaze Ceremonial Tea Pitcher & 6 Cups",
                "category": "tea",
                "basePriceEUR": 160.00,
                "rating": 5.0,
                "reviews": 35,
                "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=700&auto=format&fit=crop&q=80",
                "tag": "Ru-Kiln Glaze"
            }
        ]
    }
    with open(CONFIG_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(default_data, f, indent=2, ensure_ascii=False)
    return default_data


def save_changes_to_files(data):
    """Write updated site_data.json, favicon.svg, index.html, and app.js."""
    # Save JSON config
    save_copy = dict(data)
    # Don't persist token in plain file if user didn't want to, or keep it only locally
    with open(CONFIG_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(save_copy, f, indent=2, ensure_ascii=False)

    # 1. Generate SVG Favicon if custom emblem is used
    if not data.get("custom_favicon_file"):
        svg_code = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="18" fill="{data.get('favicon_bg', '#0f1115')}"/>
  <rect x="6" y="6" width="88" height="88" rx="14" fill="none" stroke="{data.get('favicon_gold', '#c8a96a')}" stroke-width="2.5"/>
  <text x="50" y="62" font-family="Cinzel, Georgia, serif" font-size="34" font-weight="bold" fill="{data.get('favicon_gold', '#c8a96a')}" text-anchor="middle">{data.get('favicon_text', 'HTK')}</text>
</svg>'''
        with open(FAVICON_PATH, "w", encoding="utf-8") as f:
            f.write(svg_code)

    # 2. Update PRODUCTS array and hero texts inside app.js
    with open(APP_JS_PATH, "r", encoding="utf-8") as f:
        js_content = f.read()

    products_json_str = "const PRODUCTS = " + json.dumps(data["products"], indent=2, ensure_ascii=False) + ";"
    js_content = re.sub(
        r"const PRODUCTS = \[.*?\];",
        products_json_str,
        js_content,
        flags=re.DOTALL
    )

    # Update tagline & hero_desc in EN I18N
    js_content = re.sub(
        r'(brand_tagline:\s*")([^"]*)(")',
        lambda m: m.group(1) + data["tagline"].replace('"', '\\"') + m.group(3),
        js_content,
        count=1
    )
    js_content = re.sub(
        r'(hero_desc:\s*")([^"]*)(")',
        lambda m: m.group(1) + data["hero_desc"].replace('"', '\\"') + m.group(3),
        js_content,
        count=1
    )

    with open(APP_JS_PATH, "w", encoding="utf-8") as f:
        f.write(js_content)

    # 3. Update index.html logo emblem, brand name, hero image
    with open(INDEX_PATH, "r", encoding="utf-8") as f:
        html_content = f.read()

    html_content = re.sub(
        r'(<span class="logo-kanji" id="siteLogoEmblem">)(.*?)(</span>)',
        lambda m: m.group(1) + data["logo_emblem"] + m.group(3),
        html_content
    )
    html_content = re.sub(
        r'(<img src=")([^"]+)(" alt="Yixing Teapot" class="showcase-img" id="heroShowcaseImg">)',
        lambda m: m.group(1) + data["hero_image"] + m.group(3),
        html_content
    )

    with open(INDEX_PATH, "w", encoding="utf-8") as f:
        f.write(html_content)


def push_to_github(repo, token):
    """Push index.html, style.css, app.js, favicon.svg, CNAME to GitHub."""
    headers = {
        'Authorization': f'token {token}',
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'HOTAK1-Manager'
    }

    req = urllib.request.Request(f'https://api.github.com/repos/{repo}/git/refs/heads/main', headers=headers)
    with urllib.request.urlopen(req) as resp:
        ref_data = json.loads(resp.read().decode())
    latest_commit_sha = ref_data['object']['sha']

    req = urllib.request.Request(f'https://api.github.com/repos/{repo}/git/commits/{latest_commit_sha}', headers=headers)
    with urllib.request.urlopen(req) as resp:
        commit_data = json.loads(resp.read().decode())
    base_tree_sha = commit_data['tree']['sha']

    files_to_push = ['index.html', 'style.css', 'app.js', 'favicon.svg', 'CNAME']
    # Also include any local images in assets/ if present
    assets_dir = os.path.join(BASE_DIR, 'assets')
    if os.path.exists(assets_dir):
        for fname in os.listdir(assets_dir):
            files_to_push.append(f'assets/{fname}')

    tree_items = []
    for rel_path in files_to_push:
        fpath = os.path.join(BASE_DIR, rel_path.replace('/', os.sep))
        if not os.path.exists(fpath):
            continue
        with open(fpath, 'rb') as f:
            content_b64 = base64.b64encode(f.read()).decode('ascii')
        blob_payload = json.dumps({'content': content_b64, 'encoding': 'base64'}).encode('utf-8')
        req = urllib.request.Request(
            f'https://api.github.com/repos/{repo}/git/blobs',
            data=blob_payload,
            headers={**headers, 'Content-Type': 'application/json'},
            method='POST'
        )
        with urllib.request.urlopen(req) as resp:
            blob_data = json.loads(resp.read().decode())
        tree_items.append({
            'path': rel_path,
            'mode': '100644',
            'type': 'blob',
            'sha': blob_data['sha']
        })

    tree_payload = json.dumps({'base_tree': base_tree_sha, 'tree': tree_items}).encode('utf-8')
    req = urllib.request.Request(
        f'https://api.github.com/repos/{repo}/git/trees',
        data=tree_payload,
        headers={**headers, 'Content-Type': 'application/json'},
        method='POST'
    )
    with urllib.request.urlopen(req) as resp:
        new_tree_sha = json.loads(resp.read().decode())['sha']

    commit_payload = json.dumps({
        'message': 'Update website content, photos & icon via HOTAK1 Manager',
        'tree': new_tree_sha,
        'parents': [latest_commit_sha]
    }).encode('utf-8')
    req = urllib.request.Request(
        f'https://api.github.com/repos/{repo}/git/commits',
        data=commit_payload,
        headers={**headers, 'Content-Type': 'application/json'},
        method='POST'
    )
    with urllib.request.urlopen(req) as resp:
        new_commit_sha = json.loads(resp.read().decode())['sha']

    ref_payload = json.dumps({'sha': new_commit_sha}).encode('utf-8')
    req = urllib.request.Request(
        f'https://api.github.com/repos/{repo}/git/refs/heads/main',
        data=ref_payload,
        headers={**headers, 'Content-Type': 'application/json'},
        method='PATCH'
    )
    with urllib.request.urlopen(req) as resp:
        json.loads(resp.read().decode())
    return new_commit_sha


class WebsiteManagerGUI:
    def __init__(self, root):
        self.root = root
        self.root.title("MAISON HOTAK1 — Website Content, Photo & Icon Manager")
        self.root.geometry("950x680")
        self.data = load_products_from_js()

        notebook = ttk.Notebook(root)
        notebook.pack(fill="both", expand=True, padx=12, pady=12)

        # Tab 1: Brand, Hero & Website Icon (Favicon)
        self.tab_brand = ttk.Frame(notebook)
        notebook.add(self.tab_brand, text="🏛️ Brand, Hero & Website Icon")
        self.build_brand_tab()

        # Tab 2: Products & Photos Manager
        self.tab_products = ttk.Frame(notebook)
        notebook.add(self.tab_products, text="🏺 Products & Photos (12 Lots)")
        self.build_products_tab()

        # Tab 3: Publish to GitHub
        self.tab_publish = ttk.Frame(notebook)
        notebook.add(self.tab_publish, text="🚀 Save & Publish to Live Website")
        self.build_publish_tab()

    def build_brand_tab(self):
        frame = ttk.Frame(self.tab_brand, padding=20)
        frame.pack(fill="both", expand=True)

        ttk.Label(frame, text="Logo Emblem (3 Letters, e.g. HTK):", font=("Segoe UI", 10, "bold")).grid(row=0, column=0, sticky="w", pady=6)
        self.emblem_var = tk.StringVar(value=self.data.get("logo_emblem", "HTK"))
        ttk.Entry(frame, textvariable=self.emblem_var, width=25).grid(row=0, column=1, sticky="w", pady=6)

        ttk.Label(frame, text="European Cities Tagline:", font=("Segoe UI", 10, "bold")).grid(row=1, column=0, sticky="w", pady=6)
        self.tagline_var = tk.StringVar(value=self.data.get("tagline", "PARIS · BRUSSELS · AMSTERDAM"))
        ttk.Entry(frame, textvariable=self.tagline_var, width=55).grid(row=1, column=1, sticky="w", pady=6)

        ttk.Label(frame, text="Hero Description:", font=("Segoe UI", 10, "bold")).grid(row=2, column=0, sticky="nw", pady=6)
        self.hero_desc_text = tk.Text(frame, width=55, height=4, font=("Segoe UI", 9))
        self.hero_desc_text.grid(row=2, column=1, sticky="w", pady=6)
        self.hero_desc_text.insert("1.0", self.data.get("hero_desc", ""))

        ttk.Label(frame, text="Hero Showcase Photo (URL or Local):", font=("Segoe UI", 10, "bold")).grid(row=3, column=0, sticky="w", pady=6)
        self.hero_img_var = tk.StringVar(value=self.data.get("hero_image", ""))
        ttk.Entry(frame, textvariable=self.hero_img_var, width=55).grid(row=3, column=1, sticky="w", pady=6)
        ttk.Button(frame, text="📂 Upload Photo...", command=self.pick_hero_photo).grid(row=3, column=2, padx=6)

        ttk.Separator(frame, orient="horizontal").grid(row=4, column=0, columnspan=3, fill="x", pady=18)

        ttk.Label(frame, text="Website Icon (Favicon) Generator:", font=("Segoe UI", 11, "bold")).grid(row=5, column=0, columnspan=2, sticky="w", pady=6)

        ttk.Label(frame, text="Favicon Monogram Text:").grid(row=6, column=0, sticky="w", pady=4)
        self.fav_text_var = tk.StringVar(value=self.data.get("favicon_text", "HTK"))
        ttk.Entry(frame, textvariable=self.fav_text_var, width=15).grid(row=6, column=1, sticky="w", pady=4)

        ttk.Label(frame, text="Or Upload Custom Icon (.svg / .png / .ico):").grid(row=7, column=0, sticky="w", pady=4)
        ttk.Button(frame, text="🖼️ Choose Custom Icon File...", command=self.upload_custom_favicon).grid(row=7, column=1, sticky="w", pady=4)

        ttk.Button(frame, text="💾 Save Brand & Icon Locally", command=self.save_all).grid(row=8, column=1, sticky="w", pady=20)

    def pick_hero_photo(self):
        filepath = filedialog.askopenfilename(filetypes=[("Image files", "*.jpg *.jpeg *.png *.webp *.svg")])
        if filepath:
            assets_dir = os.path.join(BASE_DIR, "assets")
            os.makedirs(assets_dir, exist_ok=True)
            fname = os.path.basename(filepath)
            dest = os.path.join(assets_dir, fname)
            shutil.copy2(filepath, dest)
            self.hero_img_var.set(f"assets/{fname}")
            messagebox.showinfo("Photo Imported", f"Copied to assets/{fname}!")

    def upload_custom_favicon(self):
        filepath = filedialog.askopenfilename(filetypes=[("Icon / Image", "*.svg *.png *.ico")])
        if filepath:
            shutil.copy2(filepath, FAVICON_PATH)
            self.data["custom_favicon_file"] = True
            messagebox.showinfo("Website Icon Updated", "Custom website icon copied to favicon.svg!")

    def build_products_tab(self):
        container = ttk.Frame(self.tab_products, padding=12)
        container.pack(fill="both", expand=True)

        left = ttk.Frame(container)
        left.pack(side="left", fill="y", padx=(0, 12))

        ttk.Label(left, text="Select Product Lot:", font=("Segoe UI", 10, "bold")).pack(anchor="w", pady=(0, 6))
        self.prod_listbox = tk.Listbox(left, width=42, height=20, font=("Segoe UI", 9))
        self.prod_listbox.pack(fill="y", expand=True)
        self.prod_listbox.bind("<<ListboxSelect>>", self.on_select_product)

        btn_bar = ttk.Frame(left)
        btn_bar.pack(fill="x", pady=6)
        ttk.Button(btn_bar, text="+ Add New Product", command=self.add_product).pack(side="left", padx=2)
        ttk.Button(btn_bar, text="🗑 Delete Selected", command=self.delete_product).pack(side="left", padx=2)

        right = ttk.Frame(container)
        right.pack(side="left", fill="both", expand=True)

        ttk.Label(right, text="Product Title (English / European):", font=("Segoe UI", 10, "bold")).grid(row=0, column=0, sticky="w", pady=6)
        self.p_name_var = tk.StringVar()
        ttk.Entry(right, textvariable=self.p_name_var, width=52).grid(row=0, column=1, columnspan=2, sticky="w", pady=6)

        ttk.Label(right, text="Category (tea / silk / incense / calligraphy):", font=("Segoe UI", 10, "bold")).grid(row=1, column=0, sticky="w", pady=6)
        self.p_cat_var = tk.StringVar()
        ttk.Combobox(right, textvariable=self.p_cat_var, values=["tea", "silk", "incense", "calligraphy"], width=22).grid(row=1, column=1, sticky="w", pady=6)

        ttk.Label(right, text="Price in EUR (€):", font=("Segoe UI", 10, "bold")).grid(row=2, column=0, sticky="w", pady=6)
        self.p_price_var = tk.StringVar()
        ttk.Entry(right, textvariable=self.p_price_var, width=20).grid(row=2, column=1, sticky="w", pady=6)

        ttk.Label(right, text="Badge / Lot Tag (e.g. Lot N° 01):", font=("Segoe UI", 10, "bold")).grid(row=3, column=0, sticky="w", pady=6)
        self.p_tag_var = tk.StringVar()
        ttk.Entry(right, textvariable=self.p_tag_var, width=30).grid(row=3, column=1, sticky="w", pady=6)

        ttk.Label(right, text="Product Photo (URL or Local File):", font=("Segoe UI", 10, "bold")).grid(row=4, column=0, sticky="w", pady=6)
        self.p_img_var = tk.StringVar()
        ttk.Entry(right, textvariable=self.p_img_var, width=42).grid(row=4, column=1, sticky="w", pady=6)
        ttk.Button(right, text="📂 Upload Photo...", command=self.pick_product_photo).grid(row=4, column=2, padx=4)

        ttk.Button(right, text="✅ Update Selected Product & Save", command=self.update_selected_product).grid(row=5, column=1, sticky="w", pady=18)

        self.refresh_product_list()
        if self.data["products"]:
            self.prod_listbox.selection_set(0)
            self.on_select_product(None)

    def refresh_product_list(self):
        self.prod_listbox.delete(0, tk.END)
        for p in self.data["products"]:
            self.prod_listbox.insert(tk.END, f"#{p['id']} | €{p['basePriceEUR']:.0f} | {p['name'][:32]}")

    def on_select_product(self, _event):
        sel = self.prod_listbox.curselection()
        if not sel:
            return
        idx = sel[0]
        p = self.data["products"][idx]
        self.current_prod_idx = idx
        self.p_name_var.set(p["name"])
        self.p_cat_var.set(p["category"])
        self.p_price_var.set(str(p["basePriceEUR"]))
        self.p_tag_var.set(p["tag"])
        self.p_img_var.set(p["image"])

    def pick_product_photo(self):
        filepath = filedialog.askopenfilename(filetypes=[("Image files", "*.jpg *.jpeg *.png *.webp")])
        if filepath:
            assets_dir = os.path.join(BASE_DIR, "assets")
            os.makedirs(assets_dir, exist_ok=True)
            fname = os.path.basename(filepath)
            dest = os.path.join(assets_dir, fname)
            shutil.copy2(filepath, dest)
            self.p_img_var.set(f"assets/{fname}")
            messagebox.showinfo("Photo Imported", f"Photo copied to assets/{fname}. Click 'Update Selected Product & Save' to apply!")

    def update_selected_product(self):
        idx = getattr(self, "current_prod_idx", None)
        if idx is None:
            return
        p = self.data["products"][idx]
        p["name"] = self.p_name_var.get().strip()
        p["category"] = self.p_cat_var.get().strip()
        try:
            p["basePriceEUR"] = float(self.p_price_var.get().strip())
        except ValueError:
            messagebox.showerror("Invalid Price", "Price must be a valid number (e.g. 185.00)")
            return
        p["tag"] = self.p_tag_var.get().strip()
        p["image"] = self.p_img_var.get().strip()
        self.refresh_product_list()
        self.prod_listbox.selection_set(idx)
        self.save_all()

    def add_product(self):
        new_id = max([p["id"] for p in self.data["products"]] + [0]) + 1
        new_p = {
            "id": new_id,
            "name": f"New Atelier Acquisition Lot N° {new_id}",
            "category": "tea",
            "basePriceEUR": 150.00,
            "rating": 5.0,
            "reviews": 12,
            "image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=700&auto=format&fit=crop&q=80",
            "tag": f"Lot N° {new_id:02d}"
        }
        self.data["products"].append(new_p)
        self.refresh_product_list()
        self.prod_listbox.selection_clear(0, tk.END)
        self.prod_listbox.selection_set(tk.END)
        self.on_select_product(None)
        self.save_all()

    def delete_product(self):
        sel = self.prod_listbox.curselection()
        if not sel:
            return
        idx = sel[0]
        del self.data["products"][idx]
        self.refresh_product_list()
        self.save_all()

    def build_publish_tab(self):
        frame = ttk.Frame(self.tab_publish, padding=24)
        frame.pack(fill="both", expand=True)

        ttk.Label(frame, text="1-Click GitHub Live Deployment (hotak1.com)", font=("Segoe UI", 13, "bold")).pack(anchor="w", pady=(0, 12))
        ttk.Label(frame, text="Repository (e.g. hotak1/hotak1.github.io):").pack(anchor="w")
        self.repo_var = tk.StringVar(value=self.data.get("github_repo", "hotak1/hotak1.github.io"))
        ttk.Entry(frame, textvariable=self.repo_var, width=45).pack(anchor="w", pady=(2, 12))

        ttk.Label(frame, text="GitHub Personal Access Token (ghp_...):").pack(anchor="w")
        self.token_var = tk.StringVar(value=self.data.get("github_token", ""))
        ttk.Entry(frame, textvariable=self.token_var, width=55, show="*").pack(anchor="w", pady=(2, 18))

        ttk.Button(frame, text="💾 Save Local Website Files Only", command=self.save_all).pack(anchor="w", pady=6)
        ttk.Button(frame, text="🚀 Save & Publish Live to hotak1.com Now!", command=self.publish_now).pack(anchor="w", pady=12)

    def save_all(self):
        self.data["logo_emblem"] = self.emblem_var.get().strip()
        self.data["tagline"] = self.tagline_var.get().strip()
        self.data["hero_desc"] = self.hero_desc_text.get("1.0", tk.END).strip()
        self.data["hero_image"] = self.hero_img_var.get().strip()
        self.data["favicon_text"] = self.fav_text_var.get().strip()
        self.data["github_repo"] = self.repo_var.get().strip()
        save_changes_to_files(self.data)
        messagebox.showinfo("Saved", "All changes have been written to index.html, app.js, and favicon.svg!")

    def publish_now(self):
        self.save_all()
        token = self.token_var.get().strip()
        repo = self.repo_var.get().strip()
        if not token:
            messagebox.showwarning("Token Needed", "Please enter your GitHub Personal Access Token (ghp_...) to publish directly.")
            return
        try:
            commit_sha = push_to_github(repo, token)
            messagebox.showinfo("Published Live!", f"Successfully pushed to GitHub!\nCommit: {commit_sha}\n\nYour live website https://hotak1.com will update in 1-2 minutes.")
        except Exception as e:
            messagebox.showerror("Publish Error", f"Failed to push to GitHub:\n{e}")


if __name__ == "__main__":
    root = tk.Tk()
    app = WebsiteManagerGUI(root)
    root.mainloop()
