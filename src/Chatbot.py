from flask import Flask, request, Response, stream_with_context, jsonify
from flask_cors import CORS
from langchain_ollama import OllamaLLM
from langchain.prompts import ChatPromptTemplate
from collections import deque

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Define the chat template
template = """
You are Medibuddy, a helpful mental health assistant. Reply concisely and supportively. Do not give medical advice.

Chat history:
{context}

User: {question}
Medibuddy:
"""

# Initialize Ollama LLM
model = OllamaLLM(model="llama3")  # Use Ollama, not OllamaLLM
prompt = ChatPromptTemplate.from_template(template)

# Use a deque for conversation history (shorter for speed)
context_history = deque(maxlen=2)


# Streaming endpoint for real-time AI response
@app.route("/api/chat", methods=["POST"])
def chat():
    user_input = request.json.get("message")
    if not user_input:
        return jsonify({"error": "No message provided"}), 400

    context_str = "\n".join(context_history)

    def generate():
        try:
            # Stream the response as it is generated (token by token or char by char)
            response_text = ""
            for chunk in model.stream(prompt.format(context=context_str, question=user_input)):
                response_text += chunk
                yield chunk
            # Update conversation history after streaming
            context_history.append(f"User: {user_input}")
            context_history.append(f"Medibuddy: {response_text}")
        except Exception as e:
            yield f"[ERROR]: {str(e)}"

    return Response(stream_with_context(generate()), mimetype="text/plain")

if __name__ == "__main__":
    app.run(debug=True, port=5000)
