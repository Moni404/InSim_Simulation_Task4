const loadArticleBtn = document.getElementById("loadArticleBtn");
const articleContainer = document.getElementById("articleContainer");

const API_URL = "https://jsonplaceholder.typicode.com/posts/1";

loadArticleBtn.addEventListener("click", async () => {

    // Prevent multiple clicks while loading
    loadArticleBtn.disabled = true;
    loadArticleBtn.textContent = "Loading...";

    try {
        const response = await fetch(API_URL);

        // Check whether the request was successful
        if (!response.ok) {
            throw new Error("Failed to fetch article");
        }

        // Convert response into JSON
        const article = await response.json();

        // Display the article
        articleContainer.innerHTML = `
            <h2 class="article-title">${article.title}</h2>
            <p class="article-body">${article.body}</p>
        `;

    } catch (error) {
        articleContainer.innerHTML = `
            <p class="placeholder">
                Unable to load the article. Please try again.
            </p>
        `;

        console.error("Error fetching article:", error);

    } finally {
        loadArticleBtn.disabled = false;
        loadArticleBtn.textContent = "Load Featured Article";
    }
});