

from flask import Flask, render_template, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)
CORS(app)

client = MongoClient("mongodb://localhost:27017")
db = client.memo


@app.route('/')
def home():
    return render_template('index.html')


# 저장
@app.route('/articles', methods=['POST'])
def postArticle():
    url = request.form['url_give']
    comment = request.form['comment_give']

    db.articles.insert_one({
        'url': url,
        'comment': comment
    })

    return jsonify({'result': 'success'})


# 조회
@app.route('/articles', methods=['GET'])
def readArticles():
    articles = list(db.articles.find())

    for a in articles:
        a['_id'] = str(a['_id'])

    return jsonify({'result': 'success', 'articles': articles})


# 삭제
@app.route('/articles/delete', methods=['POST'])
def delete_article():
    id_receive = request.form['id_give']

    db.articles.delete_one({'_id': ObjectId(id_receive)})

    return jsonify({'result': 'success'})


if __name__ == '__main__':
    app.run('0.0.0.0', port=5001, debug=True)