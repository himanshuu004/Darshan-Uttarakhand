import { useState, useEffect, useRef } from 'react'

// Predefined questions and answers database
const questionAnswerDatabase = {
  // Panch Kedar questions
  "What is Panch Kedar?": {
    answer: "Panch Kedar refers to five sacred temples of Lord Shiva located in the Garhwal Himalayas of Uttarakhand. These temples are Kedarnath, Tungnath, Rudranath, Madhyamaheshwar, and Kalpeshwar. Each temple represents a different part of Lord Shiva's body and together they form an important pilgrimage circuit for devotees.",
    relatedQuestions: [
      "Where is Kedarnath located?",
      "What is the significance of Tungnath?",
      "How to reach Panch Kedar temples?",
      "What is the best time to visit Panch Kedar?"
    ]
  },
  "Where is Kedarnath located?": {
    answer: "Kedarnath is located in the Rudraprayag district of Uttarakhand, at an altitude of 3,583 meters (11,755 feet) above sea level. It is situated near the Mandakini River in the Garhwal Himalayas. The temple is one of the twelve Jyotirlingas and is part of the Char Dham pilgrimage circuit.",
    relatedQuestions: [
      "How difficult is the trek to Kedarnath?",
      "What is the distance to Kedarnath?",
      "Is Kedarnath open throughout the year?",
      "What is the history of Kedarnath temple?"
    ]
  },
  "What is the significance of Tungnath?": {
    answer: "Tungnath is the highest Shiva temple in the world, located at an altitude of 3,680 meters (12,073 feet). It is the second temple in the Panch Kedar circuit and represents the arms of Lord Shiva. The temple offers breathtaking views of the Himalayas and is known for its ancient architecture and spiritual significance.",
    relatedQuestions: [
      "How to reach Tungnath?",
      "What is the trek distance to Tungnath?",
      "Is Tungnath accessible in winter?",
      "What is the best time to visit Tungnath?"
    ]
  },
  "How to reach Panch Kedar temples?": {
    answer: "The Panch Kedar temples are accessible by trekking. Kedarnath can be reached from Gaurikund (16 km trek), Tungnath from Chopta (3 km trek), Rudranath from Sagar village (20 km trek), Madhyamaheshwar from Ukhimath (19 km trek), and Kalpeshwar from Helang village (12 km trek). All starting points are well-connected by road from major cities.",
    relatedQuestions: [
      "What is the difficulty level of Panch Kedar trek?",
      "Are there accommodation facilities near Panch Kedar?",
      "What documents are required for Panch Kedar?",
      "Is guide necessary for Panch Kedar trek?"
    ]
  },
  "What is the best time to visit Panch Kedar?": {
    answer: "The best time to visit Panch Kedar is during the summer months (April to June) and autumn (September to November). During these months, the weather is pleasant, and the temples are accessible. Monsoon season (July-August) should be avoided due to heavy rainfall and landslides. Winter months see heavy snowfall making most temples inaccessible.",
    relatedQuestions: [
      "What is the weather like in Panch Kedar?",
      "Is Panch Kedar open in winter?",
      "What to pack for Panch Kedar visit?",
      "Are there any festivals at Panch Kedar?"
    ]
  },
  "How difficult is the trek to Kedarnath?": {
    answer: "The trek to Kedarnath is moderately difficult, covering approximately 16 kilometers from Gaurikund. It takes about 6-8 hours to complete on foot. The path involves steep ascents and can be challenging for beginners. However, ponies, palanquins, and helicopter services are available for those who need assistance. The path is well-maintained with rest stops along the way.",
    relatedQuestions: [
      "What is the altitude of Kedarnath?",
      "Are there medical facilities on Kedarnath route?",
      "What is the cost of pony service to Kedarnath?",
      "How long does it take to visit Kedarnath?"
    ]
  },
  "What is the distance to Kedarnath?": {
    answer: "The distance to Kedarnath temple from Gaurikund is 16 kilometers. Gaurikund is approximately 230 kilometers from Dehradun, 250 kilometers from Rishikesh, and 450 kilometers from Delhi. The journey involves road travel to Gaurikund followed by a trek to the temple.",
    relatedQuestions: [
      "How to reach Gaurikund?",
      "What is the road condition to Kedarnath?",
      "Are there buses to Gaurikund?",
      "What is the helicopter service cost to Kedarnath?"
    ]
  },
  "Is Kedarnath open throughout the year?": {
    answer: "No, Kedarnath temple is not open throughout the year. It opens in late April or early May (Akshaya Tritiya) and closes in late October or early November (Bhai Dooj) due to heavy snowfall during winter. The exact dates vary each year based on religious calendar and weather conditions.",
    relatedQuestions: [
      "When does Kedarnath temple open?",
      "Why is Kedarnath closed in winter?",
      "Where does the Kedarnath deity go in winter?",
      "What is the winter abode of Kedarnath?"
    ]
  },
  "What is the history of Kedarnath temple?": {
    answer: "Kedarnath temple has a rich history dating back thousands of years. It is believed to have been built by the Pandavas after the Mahabharata war. The current temple structure is said to be built by Adi Shankaracharya in the 8th century. The temple is one of the 12 Jyotirlingas and holds immense spiritual significance in Hinduism.",
    relatedQuestions: [
      "Who built Kedarnath temple?",
      "What is the architecture of Kedarnath?",
      "What is the significance of Kedarnath Jyotirlinga?",
      "Are there any legends about Kedarnath?"
    ]
  },
  "How to reach Tungnath?": {
    answer: "Tungnath can be reached by a 3-kilometer trek from Chopta, which is known as the 'Mini Switzerland of India'. Chopta is accessible by road from Rishikesh (209 km), Dehradun (225 km), or Haridwar. The trek is relatively easy and takes about 2-3 hours. The path is well-marked and suitable for beginners.",
    relatedQuestions: [
      "What is the altitude of Tungnath?",
      "Is Tungnath trek suitable for beginners?",
      "What is the best time to visit Tungnath?",
      "Are there accommodation options in Chopta?"
    ]
  },
  "What is the trek distance to Tungnath?": {
    answer: "The trek distance to Tungnath from Chopta is approximately 3 kilometers (one way). It's a relatively easy trek that takes about 2-3 hours to complete. The path is well-maintained with gradual ascent, making it suitable for people of all age groups including families with children.",
    relatedQuestions: [
      "How long does Tungnath trek take?",
      "What is the difficulty level of Tungnath trek?",
      "Is Tungnath accessible for elderly people?",
      "What is the view from Tungnath temple?"
    ]
  },
  "Is Tungnath accessible in winter?": {
    answer: "Tungnath is generally not accessible during peak winter months (December to February) due to heavy snowfall. However, it may be accessible during early winter (November) and late winter (March) depending on weather conditions. The temple remains closed during heavy snowfall periods for safety reasons.",
    relatedQuestions: [
      "When does Tungnath close?",
      "What is the weather in Tungnath during winter?",
      "Can we visit Tungnath in snow?",
      "What is the temperature in Tungnath?"
    ]
  },
  "What is the best time to visit Tungnath?": {
    answer: "The best time to visit Tungnath is during summer (April to June) and autumn (September to November). During these months, the weather is pleasant with clear skies, making it ideal for trekking and enjoying the panoramic views of the Himalayas. The monsoon season should be avoided due to slippery paths.",
    relatedQuestions: [
      "What is the weather like in Tungnath?",
      "What to wear for Tungnath visit?",
      "Are there any accommodation facilities?",
      "What is the sunrise time at Tungnath?"
    ]
  },
  
  // Panch Badri questions
  "Tell me about Badrinath temple": {
    answer: "Badrinath is one of the most sacred temples in Hinduism, dedicated to Lord Vishnu. Located in the Chamoli district of Uttarakhand at an altitude of 3,133 meters, it is one of the Char Dham and one of the 108 Divya Desams. The temple is situated on the banks of the Alaknanda River and is believed to have been established by Adi Shankaracharya.",
    relatedQuestions: [
      "What is the history of Badrinath?",
      "When is Badrinath temple open?",
      "How to reach Badrinath?",
      "What is Panch Badri?"
    ]
  },
  "What is Panch Badri?": {
    answer: "Panch Badri refers to five sacred temples dedicated to Lord Vishnu in Uttarakhand. These are Badrinath (the main temple), Yog Dhyan Badri, Bhavishya Badri, Vridha Badri, and Adi Badri. Each temple holds great spiritual significance and together they form an important part of the religious landscape of Uttarakhand.",
    relatedQuestions: [
      "Where is Yog Dhyan Badri located?",
      "What is the significance of Bhavishya Badri?",
      "How to visit all Panch Badri temples?",
      "What is the best time to visit Panch Badri?"
    ]
  },
  "Where is Yog Dhyan Badri located?": {
    answer: "Yog Dhyan Badri is located in Pandukeshwar village in the Chamoli district of Uttarakhand, at an altitude of 1,920 meters. It is situated about 20 kilometers from Badrinath. The temple is believed to be the place where King Pandu meditated, and Lord Vishnu is worshipped here in a meditative pose.",
    relatedQuestions: [
      "What is the significance of Yog Dhyan Badri?",
      "How to reach Yog Dhyan Badri?",
      "Is Yog Dhyan Badri accessible throughout the year?",
      "What is the history of Yog Dhyan Badri?"
    ]
  },
  "What is the significance of Bhavishya Badri?": {
    answer: "Bhavishya Badri, meaning 'Future Badri', is believed to be the place where Lord Vishnu will appear in the future. Located in Subain village at an altitude of 2,744 meters, it is about 17 kilometers from Joshimath. According to legends, when the current Badrinath becomes inaccessible, devotees will worship at Bhavishya Badri.",
    relatedQuestions: [
      "How to reach Bhavishya Badri?",
      "What is the legend of Bhavishya Badri?",
      "Is Bhavishya Badri open for darshan?",
      "What is the best time to visit Bhavishya Badri?"
    ]
  },
  "What is the history of Badrinath?": {
    answer: "Badrinath temple has a rich history dating back to ancient times. It is believed that the temple was originally established by Adi Shankaracharya in the 8th century. The temple was later renovated by the Garhwal kings. The current structure is said to have been built in the 16th century. The temple is mentioned in various ancient texts and is considered one of the holiest shrines in Hinduism.",
    relatedQuestions: [
      "Who discovered Badrinath?",
      "What is the architecture of Badrinath?",
      "What is the significance of Badrinath in Char Dham?",
      "Are there any festivals at Badrinath?"
    ]
  },
  "When is Badrinath temple open?": {
    answer: "Badrinath temple opens in late April or early May (usually on Akshaya Tritiya) and closes in late October or early November (around Diwali or Bhai Dooj). The exact dates are announced each year based on the religious calendar. During winter, the deity is moved to Joshimath where worship continues.",
    relatedQuestions: [
      "Why is Badrinath closed in winter?",
      "Where is Badrinath deity in winter?",
      "What is the winter abode of Badrinath?",
      "When does Badrinath open in 2024?"
    ]
  },
  "How to reach Badrinath?": {
    answer: "Badrinath is well-connected by road. The nearest airport is Jolly Grant Airport in Dehradun (317 km), and the nearest railway station is Rishikesh (295 km). From there, you can take buses or taxis to Badrinath. The road journey from Rishikesh takes about 10-12 hours. The temple is directly accessible by road, no trekking required.",
    relatedQuestions: [
      "What is the road condition to Badrinath?",
      "Are there direct buses to Badrinath?",
      "What is the distance from Delhi to Badrinath?",
      "Is helicopter service available to Badrinath?"
    ]
  },
  
  // Char Dham questions
  "What is Char Dham?": {
    answer: "Char Dham refers to the four sacred pilgrimage sites in Uttarakhand: Badrinath (dedicated to Lord Vishnu), Kedarnath (dedicated to Lord Shiva), Gangotri (source of River Ganga), and Yamunotri (source of River Yamuna). These four sites form the most important pilgrimage circuit in Hinduism and are visited by millions of devotees every year.",
    relatedQuestions: [
      "What is the order of Char Dham yatra?",
      "How long does Char Dham yatra take?",
      "What is the best time for Char Dham?",
      "What is the significance of Char Dham?"
    ]
  },
  "What is the order of Char Dham yatra?": {
    answer: "The traditional order of Char Dham yatra is: Yamunotri (first), Gangotri (second), Kedarnath (third), and Badrinath (fourth). This order follows the geographical route and is considered auspicious. However, many pilgrims also visit in reverse order or based on temple opening dates. The yatra typically starts from Haridwar or Rishikesh.",
    relatedQuestions: [
      "How to plan Char Dham yatra?",
      "What is the distance between Char Dham temples?",
      "How many days required for Char Dham?",
      "What is the cost of Char Dham yatra?"
    ]
  },
  "How long does Char Dham yatra take?": {
    answer: "A complete Char Dham yatra typically takes 10-12 days if done by road. This includes travel time between the four sites and time for darshan at each temple. If you include additional time for rest, acclimatization, and visiting nearby places, it can take 15-20 days. Helicopter services are available which can reduce the time significantly.",
    relatedQuestions: [
      "What is the shortest route for Char Dham?",
      "Can Char Dham be done in a week?",
      "What is the helicopter package for Char Dham?",
      "What is the best way to do Char Dham?"
    ]
  },
  "What is the best time for Char Dham?": {
    answer: "The best time for Char Dham yatra is during summer (May to June) and autumn (September to October). During these months, all four temples are open, weather is pleasant, and roads are accessible. Monsoon season (July-August) should be avoided due to heavy rainfall and landslides. Winter months see all temples closed.",
    relatedQuestions: [
      "When do Char Dham temples open?",
      "What is the weather during Char Dham?",
      "What to pack for Char Dham yatra?",
      "Are there any age restrictions for Char Dham?"
    ]
  },
  "What is the significance of Char Dham?": {
    answer: "Char Dham holds immense spiritual significance in Hinduism. It is believed that visiting all four Dhams helps in attaining moksha (liberation). Each Dham represents a different aspect of divinity - Badrinath (preservation), Kedarnath (destruction), Gangotri (purity), and Yamunotri (source of life). The yatra is considered a journey of spiritual purification and devotion.",
    relatedQuestions: [
      "Why is Char Dham important?",
      "What are the benefits of Char Dham yatra?",
      "Is Char Dham mentioned in scriptures?",
      "What is the spiritual meaning of Char Dham?"
    ]
  },
  
  // General Uttarakhand questions
  "Best time to visit Uttarakhand?": {
    answer: "The best time to visit Uttarakhand depends on your purpose. For temple visits and pilgrimage: April to June and September to November. For adventure activities and trekking: March to June and September to November. For snowfall and winter sports: December to February (in higher altitudes). Monsoon (July-August) should generally be avoided due to heavy rainfall.",
    relatedQuestions: [
      "What is the weather in Uttarakhand?",
      "Is Uttarakhand safe to visit?",
      "What are the main tourist attractions?",
      "What to pack for Uttarakhand trip?"
    ]
  },
  "What is the weather in Uttarakhand?": {
    answer: "Uttarakhand experiences diverse weather due to varying altitudes. Summers (April-June) are pleasant with temperatures ranging from 15°C to 30°C. Monsoons (July-September) bring heavy rainfall. Winters (October-March) are cold with temperatures dropping below freezing in higher altitudes. The weather varies significantly between plains and mountains.",
    relatedQuestions: [
      "What is the temperature in Uttarakhand?",
      "Does it snow in Uttarakhand?",
      "What is the monsoon season in Uttarakhand?",
      "How to prepare for Uttarakhand weather?"
    ]
  },
  "What are the main tourist attractions in Uttarakhand?": {
    answer: "Uttarakhand offers diverse attractions including Char Dham and Panch Kedar temples for spiritual tourism, hill stations like Mussoorie, Nainital, and Auli for leisure, adventure destinations like Rishikesh for rafting and trekking, national parks like Jim Corbett and Valley of Flowers for wildlife, and numerous trekking routes in the Himalayas.",
    relatedQuestions: [
      "What are the best hill stations in Uttarakhand?",
      "What adventure activities are available?",
      "What are the famous trekking routes?",
      "What wildlife sanctuaries are in Uttarakhand?"
    ]
  },
  "What to pack for Uttarakhand trip?": {
    answer: "For Uttarakhand, pack warm clothes (woolens, jackets), comfortable trekking shoes, rain gear (umbrella, raincoat), first aid kit, personal medications, identity documents, camera, power bank, water bottle, and snacks. For temple visits, carry traditional attire. For trekking, include trekking gear, sleeping bags, and torches. Pack according to the season and altitude you're visiting.",
    relatedQuestions: [
      "What clothes to wear in Uttarakhand?",
      "What documents are needed?",
      "What medicines to carry?",
      "What is the luggage limit for Uttarakhand?"
    ]
  }
}

function AIChatBox({ isOpen, onClose }) {
  // State management
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentRelatedQuestions, setCurrentRelatedQuestions] = useState([])
  
  // Refs for DOM manipulation
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  // Initial recommended questions
  const initialQuestions = [
    "What is Panch Kedar?",
    "Tell me about Badrinath temple",
    "Best time to visit Uttarakhand?",
    "What is Char Dham?"
  ]

  // Load chat history from localStorage on component mount
  useEffect(() => {
    try {
      const savedMessages = localStorage.getItem('uttarakhand_chat_history')
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages)
        setMessages(parsed)
        // Restore related questions if last message was an answer
        if (parsed.length > 0 && parsed[parsed.length - 1].relatedQuestions) {
          setCurrentRelatedQuestions(parsed[parsed.length - 1].relatedQuestions)
        }
      }
    } catch (error) {
      console.error('Error loading chat history:', error)
      localStorage.removeItem('uttarakhand_chat_history')
    }
  }, [])

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem('uttarakhand_chat_history', JSON.stringify(messages))
      } catch (error) {
        console.error('Error saving chat history:', error)
      }
    }
  }, [messages])

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isLoading])

  // Focus input field when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 100)
    }
  }, [isOpen])

  // Find answer for a question
  const findAnswer = (question) => {
    // Try exact match first
    if (questionAnswerDatabase[question]) {
      return questionAnswerDatabase[question]
    }
    
    // Try case-insensitive match
    const lowerQuestion = question.toLowerCase().trim()
    for (const key in questionAnswerDatabase) {
      if (key.toLowerCase() === lowerQuestion) {
        return questionAnswerDatabase[key]
      }
    }
    
    // Try partial match
    for (const key in questionAnswerDatabase) {
      if (key.toLowerCase().includes(lowerQuestion) || lowerQuestion.includes(key.toLowerCase())) {
        return questionAnswerDatabase[key]
      }
    }
    
    return null
  }

  // Send message
  const sendMessage = async (messageText = null) => {
    const userMessage = (messageText || input.trim()).trim()
    if (!userMessage) return

    // Clear any previous errors
    setError(null)

    // Create user message object
    const newUserMessage = {
      role: 'user',
      content: userMessage,
      timestamp: new Date().toISOString()
    }

    // Update messages state with user message
    setMessages(prev => [...prev, newUserMessage])
    setInput('')
    setIsLoading(true)

    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 500))

    try {
      // Check if question exists in database
      const qaData = findAnswer(userMessage)

      if (qaData) {
        // Found answer in database
        const aiMessage = {
          role: 'assistant',
          content: qaData.answer,
          timestamp: new Date().toISOString(),
          relatedQuestions: qaData.relatedQuestions
        }

        setMessages(prev => [...prev, aiMessage])
        setCurrentRelatedQuestions(qaData.relatedQuestions)
        setError(null)
      } else {
        // Question not found - show loading message
        const loadingMessage = {
          role: 'assistant',
          content: 'Your response is loading...',
          timestamp: new Date().toISOString(),
          isLoading: true
        }

        setMessages(prev => [...prev, loadingMessage])
        
        // After a delay, show that we don't have answer
        setTimeout(() => {
          setMessages(prev => {
            const updated = [...prev]
            const lastIndex = updated.length - 1
            if (updated[lastIndex]?.isLoading) {
              updated[lastIndex] = {
                role: 'assistant',
                content: 'I apologize, but I don\'t have information about that specific question. Please try asking about Panch Kedar, Panch Badri, Char Dham, or general information about Uttarakhand.',
                timestamp: new Date().toISOString(),
                relatedQuestions: initialQuestions
              }
            }
            return updated
          })
          setCurrentRelatedQuestions(initialQuestions)
        }, 2000)
      }
    } catch (error) {
      console.error('Error processing message:', error)
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
        isError: true,
        relatedQuestions: initialQuestions
      }
      setMessages(prev => [...prev, errorMessage])
      setCurrentRelatedQuestions(initialQuestions)
    } finally {
      setIsLoading(false)
    }
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isLoading && input.trim()) {
      sendMessage()
    }
  }

  // Handle recommended question click
  const handleRecommendedClick = (question) => {
    if (!isLoading) {
      sendMessage(question)
    }
  }

  // Clear chat history
  const clearChat = () => {
    setMessages([])
    setCurrentRelatedQuestions([])
    setError(null)
    try {
      localStorage.removeItem('uttarakhand_chat_history')
    } catch (error) {
      console.error('Error clearing chat history:', error)
    }
  }

  // Get questions to display
  const getQuestionsToShow = () => {
    if (currentRelatedQuestions.length > 0) {
      return currentRelatedQuestions
    }
    if (messages.length === 0) {
      return initialQuestions
    }
    const lastMessage = messages[messages.length - 1]
    if (lastMessage?.relatedQuestions) {
      return lastMessage.relatedQuestions
    }
    return initialQuestions
  }

  // Don't render if chat is closed
  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-2 sm:p-4"
      onClick={(e) => {
        // Close on backdrop click
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="bg-white rounded-lg sm:rounded-xl shadow-2xl w-full max-w-2xl h-[90vh] sm:h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg sm:rounded-t-xl">
          <div className="flex items-center space-x-2 flex-1 min-w-0">
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${error ? 'bg-red-500' : 'bg-green-500'}`}></div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 truncate">Ask Chat Assistance</h2>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <button
              onClick={clearChat}
              disabled={messages.length === 0}
              className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 px-2 sm:px-3 py-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Clear chat history"
            >
              Clear
            </button>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-gray-800 p-1.5 sm:p-2 rounded hover:bg-gray-100 transition-colors"
              title="Close chat"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 border-b border-red-200 px-3 sm:px-4 py-2">
            <p className="text-xs sm:text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gray-50">
          {messages.length === 0 ? (
            <div className="text-center py-6 sm:py-8">
              <div className="mb-3 sm:mb-4">
                <svg className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6 px-2">Start a conversation about Uttarakhand!</p>
              <div className="space-y-2 max-w-md mx-auto px-2">
                <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Recommended Questions:</p>
                {initialQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleRecommendedClick(question)}
                    disabled={isLoading}
                    className="block w-full text-left px-3 sm:px-4 py-2 sm:py-3 bg-white hover:bg-gray-100 rounded-lg text-xs sm:text-sm text-gray-700 transition-colors shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message, index) => (
                <div key={index}>
                  <div
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} mb-2`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[80%] rounded-lg p-2 sm:p-3 ${
                        message.role === 'user'
                          ? 'bg-gray-800 text-white'
                          : message.isError
                          ? 'bg-red-50 text-red-800 border border-red-200'
                          : message.isLoading
                          ? 'bg-blue-50 text-blue-800 border border-blue-200'
                          : 'bg-white text-gray-800 shadow-sm'
                      }`}
                    >
                      <p className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    </div>
                  </div>
                  
                  {/* Show related questions after assistant response */}
                  {message.role === 'assistant' && 
                   !message.isLoading && 
                   !message.isError && 
                   message.relatedQuestions && 
                   message.relatedQuestions.length > 0 && (
                    <div className="mb-3 sm:mb-4">
                      <p className="text-xs font-semibold text-gray-600 mb-2 px-2">Related Questions:</p>
                      <div className="space-y-1.5 sm:space-y-2">
                        {message.relatedQuestions.map((question, qIndex) => (
                          <button
                            key={qIndex}
                            onClick={() => handleRecommendedClick(question)}
                            disabled={isLoading}
                            className="block w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 bg-white hover:bg-gray-100 rounded-lg text-xs text-gray-700 transition-colors shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-3 sm:p-4 bg-white rounded-b-lg sm:rounded-b-xl">
          <form onSubmit={handleSubmit} className="flex space-x-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI about Uttarakhand..."
              className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent resize-none"
              rows="2"
              disabled={isLoading}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(e)
                }
              }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-4 sm:px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-sm sm:text-base"
            >
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AIChatBox
