import joblib, re, string

model = joblib.load('models/model.pkl')
vec = joblib.load('models/vectorizer.pkl')

text = 'SHOCKING: Government secretly putting fluoride in water supply to control population. Whistleblowers reveal the truth that mainstream media refuses to cover.'
text = text.lower().translate(str.maketrans('', '', string.punctuation))
v = vec.transform([text])

print('Label:', model.predict(v))
print('Proba (fake, real):', model.predict_proba(v))