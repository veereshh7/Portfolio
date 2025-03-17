from flask import Flask, request, jsonify
from datetime import datetime

app = Flask(__name__)
birthdays = {}

@app.route('/add_birthday', methods=['POST'])
def add_birthday():
    data = request.json
    name = data['name']
    birthday = data['birthday']
    birthdays[name] = birthday
    return jsonify({"message": "Birthday added!"})

@app.route('/check_birthdays', methods=['GET'])
def check_birthdays():
    today = datetime.now().strftime("%Y-%m-%d")
    matches = [name for name, birthday in birthdays.items() if birthday == today]
    return jsonify(matches)

if __name__ == '__main__':
    app.run(debug=True)
