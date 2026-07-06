$(document).ready(function () {
    showArticles();
});

function postArticle() {
    let url = $("#post-url").val();
    let comment = $("#post-comment").val();

    $.ajax({
        type: "POST",
        url: "/articles",
        data: {
            url_give: url,
            comment_give: comment
        },
        success: function (response) {
            if (response.result === "success") {
                $("#post-url").val("");
                $("#post-comment").val("");
                showArticles();
            }
        }
    });
}


function showArticles() {
    $.ajax({
        type: "GET",
        url: "/articles",
        success: function (response) {
            let articles = response.articles;
            $("#articles-box").empty();

            for (let i = 0; i < articles.length; i++) {
                let url = articles[i].url;
                let comment = articles[i].comment;
                let id = articles[i]._id;

                let temp_html = `
                    <div class="card">
                        <button class="delete-btn" onclick="deleteArticle('${id}')">X</button>

                        <a href="${url}" target="_blank" class="card-url">
                            🔗 ${url}
                        </a>

                        <div class="card-comment">
                            ${comment}
                        </div>
                    </div>
                `;

                $("#articles-box").append(temp_html);
            }
        }
    });
}


function deleteArticle(id) {
    $.ajax({
        type: "POST",
        url: "/articles/delete",
        data: { id_give: id },
        success: function (response) {
            if (response.result === "success") {
                showArticles();
            }
        }
    });
}