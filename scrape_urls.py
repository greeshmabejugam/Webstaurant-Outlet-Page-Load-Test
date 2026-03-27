import requests
from bs4 import BeautifulSoup
import csv

url = "https://www.webstaurantstore.com/outlet.html"

response = requests.get(url)
soup = BeautifulSoup(response.text, "html.parser")

with open("product_urls.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["url"])
    for a in soup.find_all("a", href=True):
        href = a["href"]
        if href.startswith("/outlet/") and href.endswith(".html"):
            writer.writerow([href])

print("Done")