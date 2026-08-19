import { useEffect, useRef, useState } from 'react'

const BOT_NAME = 'Ada'
const TYPING_DELAY = 800

const FALLBACK = [
  "I'm not sure about that. Try asking about the weather, time, jokes, or saying hello!",
  "Hmm, I don't have an answer for that yet. Ask me about the weather, jokes, or math!",
  "That's beyond my knowledge. Try: 'tell me a joke', 'what's the weather?', or 'hello'.",
]

const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs!",
  "Why did the developer go broke? Because he used up all his cache.",
  "There are only 10 types of people in the world: those who understand binary and those who don't.",
  "Why don't robots ever panic? Because they have their nerves in their circuits.",
  "I told my computer I needed a break... now it won't stop sending me KitKat ads.",
]

function getBotReply(input) {
  const text = input.trim().toLowerCase()

  if (/^(hi|hello|hey|yo|sup)\b/.test(text)) {
    return "Hello! I'm " + BOT_NAME + ". Ask me about the weather, time, jokes, or some math."
  }

  if (/(how are you|how's it going|hows it going|how do you do)/.test(text)) {
    return "I'm doing great, thanks for asking! All systems running at 100%."
  }

  if (text.includes('who are you') || text.includes('your name') || text.includes('what are you')) {
    return "I'm " + BOT_NAME + ", a friendly rule-based chatbot built with React and Vite."
  }

  if (text.includes('joke') || text.includes('funny')) {
    return JOKES[Math.floor(Math.random() * JOKES.length)]
  }

  if (text.includes('weather')) {
    return "I don't have a live forecast, but the weather is always sunny in the demo. Build me a weather API and I'll be accurate!"
  }

  if (text.includes('time') || text.includes('clock') || text.includes('date')) {
    return "It's " + new Date().toLocaleString([], {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' in your timezone.'
  }

  if (text.includes('bye') || text.includes('goodbye')) {
    return 'Goodbye! Come back anytime. (You can close this window or reload to restart.)'
  }

  if (text.includes('thank')) {
    return "You're welcome! Happy to help."
  }

  const math = text.match(/(-?\d+)\s*([+\-*/xX])\s*(-?\d+)/)
  if (math) {
    const a = parseFloat(math[1])
    const b = parseFloat(math[3])
    const op = math[2]
    if (op === '/' && b === 0) return 'Division by zero is undefined... but still an infinite delight!'
    let result
    if (op === '+') result = a + b
    else if (op === '-') result = a - b
    else if (op === '*' || op === 'x' || op === 'X') result = a * b
    else result = a / b
    return a + ' ' + op + ' ' + b + ' = ' + result
  }

  return FALLBACK[Math.floor(Math.random() * FALLBACK.length)]
}

function Message({ role, text }) {
  return (
    <div className={'msg ' + (role === 'user' ? 'msg-user' : 'msg-bot')}>
      <div className="msg-bubble">{text}</div>
    </div>
  )
}

function Chatbot() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi, I'm " + BOT_NAME + '! Ask me anything or type a question below.' },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  function handleSend(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || isTyping) return

    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'bot', text: getBotReply(text) }])
      setIsTyping(false)
    }, TYPING_DELAY)
  }

  return (
    <div className="chat-card">
      <header className="chat-header">
        <div className="chat-avatar">{BOT_NAME[0]}</div>
        <div>
          <h1>{BOT_NAME}</h1>
          <span className="chat-status">
            <span className="status-dot" />
            Online — mock chatbot
          </span>
        </div>
      </header>

      <div className="chat-body">
        {messages.map((m, i) => (
          <Message key={i} role={m.role} text={m.text} />
        ))}
        {isTyping && (
          <div className="msg msg-bot">
            <div className="msg-bubble typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form className="chat-input" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message…"
          aria-label="Message"
          autoFocus
        />
        <button type="submit" disabled={!input.trim() || isTyping}>
          Send
        </button>
      </form>
    </div>
  )
}

export default Chatbot
