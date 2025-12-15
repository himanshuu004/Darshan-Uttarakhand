import { motion } from 'framer-motion'

function AskAI() {
  const questions = [
    {
      question: "What is Panch Kedar?",
      answer: "Panch Kedar refers to five sacred temples of Lord Shiva located in the Garhwal Himalayas of Uttarakhand. These temples are Kedarnath, Tungnath, Rudranath, Madhyamaheshwar, and Kalpeshwar. Each temple represents a different part of Lord Shiva's body."
    },
    {
      question: "What is Panch Badri?",
      answer: "Panch Badri are five sacred temples dedicated to Lord Vishnu in Uttarakhand. They include Badrinath (the main temple), Yog Dhyan Badri, Bhavishya Badri, Vridha Badri, and Adi Badri. These temples hold great spiritual significance for devotees."
    },
    {
      question: "What is the best time to visit Uttarakhand?",
      answer: "The best time to visit Uttarakhand is during the summer months (April to June) and autumn (September to November) when the weather is pleasant and most temples are accessible. Winter months can be harsh with heavy snowfall."
    },
    {
      question: "What is Char Dham?",
      answer: "Char Dham refers to the four sacred pilgrimage sites in Uttarakhand: Badrinath (dedicated to Lord Vishnu), Kedarnath (dedicated to Lord Shiva), Gangotri (source of River Ganga), and Yamunotri (source of River Yamuna)."
    },
    {
      question: "How difficult is the trek to Kedarnath?",
      answer: "The trek to Kedarnath is moderately difficult, covering about 16 kilometers from Gaurikund. It takes approximately 6-8 hours to complete. The path is well-maintained but involves steep ascents. Ponies and palanquins are available for those who need assistance."
    },
    {
      question: "What is the significance of these temples?",
      answer: "These temples are not just religious sites but also represent the rich cultural and spiritual heritage of India. They are believed to have been established thousands of years ago and continue to attract millions of devotees seeking spiritual enlightenment and blessings."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 sm:mb-6">Ask AI</h1>
          <div className="w-24 sm:w-32 h-1 bg-gray-800 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
            Get instant answers about Uttarakhand's culture, temples, and traditions
          </p>
        </motion.div>

        {/* Questions Grid */}
        <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
          {questions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-5 sm:p-6 md:p-8 bg-white rounded-xl border-l-4 border-gray-800 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <p className="text-gray-800 font-semibold text-base sm:text-lg md:text-xl mb-3 sm:mb-4">{item.question}</p>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">{item.answer}</p>
            </motion.div>
          ))}
        </div>

        {/* Info Box */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="p-5 sm:p-6 md:p-8 bg-blue-50 rounded-xl border border-blue-200 shadow-md"
        >
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
            <strong className="text-gray-800">Note:</strong> This is a demo page. In the future, you can integrate an AI chatbot here to answer questions about Uttarakhand in real-time.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default AskAI