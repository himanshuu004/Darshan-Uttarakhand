import { motion } from 'framer-motion'

function About() {
  const sections = [
    {
      title: "The Land of Gods",
      description: "Uttarakhand, also known as Devbhumi (Land of Gods), is a state in northern India known for its natural beauty, spiritual significance, and rich cultural heritage. The state is home to some of the most sacred Hindu temples and pilgrimage sites, making it a destination for millions of devotees and tourists every year."
    },
    {
      title: "Spiritual Significance",
      description: "Uttarakhand is home to the Char Dham (four sacred sites) - Badrinath, Kedarnath, Gangotri, and Yamunotri. It also houses the Panch Kedar and Panch Badri temples, making it one of the most important pilgrimage destinations in India. These temples are not just places of worship but also centers of spiritual learning and enlightenment."
    },
    {
      title: "Natural Beauty",
      description: "The state is blessed with the majestic Himalayas, pristine rivers like Ganges and Yamuna, lush green valleys, and diverse wildlife. It's a paradise for nature lovers and adventure enthusiasts. From snow-capped peaks to dense forests, from serene lakes to gushing waterfalls, Uttarakhand offers breathtaking natural landscapes."
    },
    {
      title: "Culture and Traditions",
      description: "Uttarakhand has a rich cultural heritage with unique traditions, festivals, music, and dance forms. The people of Uttarakhand are known for their warm hospitality and deep-rooted spiritual beliefs. Traditional festivals like Kumbh Mela, Nanda Devi Raj Jat, and various temple festivals showcase the vibrant cultural life of the state."
    },
    {
      title: "Adventure and Tourism",
      description: "Beyond spirituality, Uttarakhand offers numerous adventure activities including trekking, mountaineering, river rafting, skiing, and wildlife safaris. Popular destinations like Rishikesh, Mussoorie, Nainital, and Auli attract tourists from around the world seeking both adventure and tranquility."
    },
    {
      title: "Conservation and Environment",
      description: "Uttarakhand is committed to environmental conservation with several national parks and wildlife sanctuaries including Jim Corbett National Park, Valley of Flowers, and Nanda Devi Biosphere Reserve. The state plays a crucial role in preserving the fragile Himalayan ecosystem."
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 sm:mb-6">About Uttarakhand</h1>
          <div className="w-24 sm:w-32 h-1 bg-gray-800 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
            Discover the land of gods and natural beauty, where spirituality meets nature
          </p>
        </motion.div>

        {/* Content Sections */}
        <div className="space-y-6 sm:space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10 border-l-4 border-gray-800 hover:shadow-lg transition-shadow duration-300"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">{section.title}</h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                {section.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About