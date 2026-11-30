import urllib.request

slug = "the-toll-of-the-puerto-rico-corruption-case-wanda-vazquez-herrera-velutini-rossini"
url = f"http://localhost:3002/article/{slug}"

try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=10) as resp:
        code = resp.getcode()
        html = resp.read().decode('utf-8', errors='ignore')
        print(f"HTTP Status: {code}")
        print(f"HTML Length: {len(html)} bytes")
        
        # Check key phrases
        checks = [
            ("Title present", "The Toll of the Puerto Rico Corruption Case" in html),
            ("Wanda Vázquez present", "Wanda Vázquez Garced" in html),
            ("Herrera Velutini present", "Julio Herrera Velutini" in html),
            ("Mark Rossini present", "Mark Rossini" in html),
            ("Metadata complaint present", "metadata essential" in html),
            ("Case file quote 1 present", "The false narrative of personal corruption" in html),
            ("Case file quote 2 present", "The prosecutors could only acknowledge" in html),
            ("Presidential pardon present", "President Donald Trump" in html or "Presidential Pardons" in html),
            ("Hero image rendered", "toll-of-puerto-rico-corruption-case-vazquez-herrera-rossini.jpg" in html),
        ]
        
        all_ok = True
        for name, ok in checks:
            print(f"  {name}: {'PASS' if ok else 'FAIL'}")
            if not ok:
                all_ok = False
        
        print("\nVerification Result:", "SUCCESS" if all_ok and code == 200 else "FAIL")
except Exception as e:
    print("Verification Error:", e)
