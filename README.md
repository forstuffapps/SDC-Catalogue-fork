# SDC-Catalogue
SDC catalogue
Sri Durga Collections catalogue
Open index.html in a browser to preview the static catalogue.
Publish with GitHub Pages
1.
Create a GitHub repository and upload the contents of this folder to the repository root, including the assets folder.
2.
In the repository, open Settings → Pages.
3.
Under Build and deployment, choose Deploy from a branch. Select the main branch and / (root), then save.
4.
GitHub will display the website address on the Pages settings screen once it is ready.
Add the original photos
Put each original image in the assets folder. In script.js, find its matching entry in the pairs list and replace original: null with the image path, for example original: 'assets/my-saree.jpg'. Add another object to the list for a new saree, with a name, poster path and original path. Each pair appears together, with the poster on the left.
No build tools or server are required. The site uses Google Fonts when available, with fallback fonts otherwise.
