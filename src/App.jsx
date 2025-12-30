import { useState, useEffect, useRef } from 'react'
import { Heart, Edit2, Save, Sparkles, Download, Upload, CheckCircle, X, ArrowLeft, ArrowRight, List, ChevronRight } from 'lucide-react'
import { defaultAnswers } from './defaultData.js'

// Floating hearts component
const FloatingHearts = () => {
  const hearts = Array.from({ length: 15 }, (_, i) => i)
  
  return (
    <>
      {hearts.map((i) => (
        <div
          key={i}
          className="floating-heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
          }}
        >
          <Heart
            className="w-4 h-4 text-pink-400 fill-pink-400 opacity-60"
            style={{
              transform: `scale(${0.5 + Math.random() * 0.5})`,
            }}
          />
        </div>
      ))}
    </>
  )
}

const questions = [
  {
    id: 1,
    question: "Anh thấy em có những ưu điểm gì, nhược điểm gì?",
    placeholder: "Hãy viết về những ưu điểm và nhược điểm của em mà anh nhận thấy..."
  },
  {
    id: 2,
    question: "Thích em nhất ở điểm nào, cái nào anh không hài lòng nhất?",
    placeholder: "Hãy chia sẻ điều anh thích nhất và điều anh không hài lòng nhất..."
  },
  {
    id: 3,
    question: "Anh nhớ nhất khoảnh khắc nào? Kể ra, phải chi tiết, đủ ấn tượng, cả thích lẫn khoảnh khắc không thích?",
    placeholder: "Hãy kể lại những khoảnh khắc đáng nhớ nhất, cả những điều đẹp và những điều không vui..."
  },
  {
    id: 4,
    question: "Sau chia tay khi nhớ đến em, anh nhớ đến những kỉ niệm nào?",
    placeholder: "Những kỉ niệm nào xuất hiện trong tâm trí anh khi nghĩ về em..."
  },
  {
    id: 5,
    question: "Nếu tiếp tục anh nghĩ a có thay đổi được không và e có thay đổi được không?",
    placeholder: "Hãy chia sẻ suy nghĩ của anh về khả năng thay đổi của cả hai..."
  },
  {
    id: 6,
    question: "Anh cảm thấy anh đối với em như thế nào, tốt ở cái nào, xấu ở cái nào?",
    placeholder: "Hãy thành thật về cách anh đối xử với em, cả những điều tốt và chưa tốt..."
  }
]

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed top-4 right-4 z-50 toast-enter">
      <div className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-md border ${
        type === 'success' 
          ? 'bg-gradient-to-r from-green-500/95 to-emerald-500/95 border-green-400/50' 
          : 'bg-gradient-to-r from-red-500/95 to-rose-500/95 border-red-400/50'
      }`}>
        {type === 'success' ? (
          <CheckCircle className="w-6 h-6 text-white drop-shadow-lg" />
        ) : (
          <X className="w-6 h-6 text-white drop-shadow-lg" />
        )}
        <p className="text-white font-semibold text-shadow-soft">{message}</p>
        <button
          onClick={onClose}
          className="ml-2 text-white/80 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

// Progress Bar Component
const ProgressBar = ({ current, total }) => {
  const percentage = (current / total) * 100
  
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-white/80 text-sm font-medium">Câu {current} / {total}</span>
        <span className="text-white/80 text-sm font-medium">{Math.round(percentage)}%</span>
      </div>
      <div className="w-full h-2 bg-black/30 rounded-full overflow-hidden backdrop-blur-sm">
        <div 
          className="h-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 rounded-full transition-all duration-500 ease-out shadow-lg"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function App() {
  // Luôn dùng defaultData làm source of truth
  // Khi reload, luôn quay về defaultData
  // Nếu muốn thay đổi vĩnh viễn, sửa trực tiếp trong file defaultData.js
  const [answers, setAnswers] = useState(() => {
    // Luôn bắt đầu với defaultAnswers (không đọc từ localStorage)
    return { ...defaultAnswers }
  })
  const [currentStep, setCurrentStep] = useState(0) // 0 = intro, 1-6 = questions, 7 = outro
  const [viewMode, setViewMode] = useState('journey') // 'journey' or 'all'
  const [editingId, setEditingId] = useState(null)
  const [tempAnswer, setTempAnswer] = useState('')
  const [toast, setToast] = useState(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const fileInputRef = useRef(null)

  // Không lưu vào localStorage
  // Mọi thay đổi chỉ là tạm thời trong session
  // Để thay đổi vĩnh viễn, sửa file defaultData.js

  const handleEdit = (id) => {
    setEditingId(id)
    setTempAnswer(answers[id] || '')
  }

  const handleSave = (id) => {
    setAnswers(prev => ({ ...prev, [id]: tempAnswer }))
    setEditingId(null)
    setTempAnswer('')
    // Chỉ lưu tạm trong state, không persist
    // Để thay đổi vĩnh viễn, sửa file defaultData.js
  }

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn reset về dữ liệu mặc định? Mọi thay đổi tạm thời sẽ bị mất.')) {
      setAnswers({ ...defaultAnswers })
      setEditingId(null)
      setTempAnswer('')
      setToast({ message: 'Đã reset về dữ liệu mặc định', type: 'success' })
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setTempAnswer('')
  }

  const handleNext = () => {
    if (currentStep < questions.length) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentStep(prev => prev + 1)
        setIsTransitioning(false)
      }, 300)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentStep(prev => prev - 1)
        setIsTransitioning(false)
      }, 300)
    }
  }

  const handleExport = () => {
    try {
      const exportData = {
        title: 'Những Lời Từ Trái Tim',
        exportDate: new Date().toLocaleString('vi-VN'),
        questions: questions.map(q => ({
          id: q.id,
          question: q.question,
          answer: answers[q.id] || ''
        }))
      }

      const jsonData = JSON.stringify(exportData, null, 2)
      const jsonBlob = new Blob([jsonData], { type: 'application/json' })
      const jsonUrl = URL.createObjectURL(jsonBlob)
      const jsonLink = document.createElement('a')
      jsonLink.href = jsonUrl
      jsonLink.download = `nhung-loi-tu-trai-tim-${new Date().toISOString().split('T')[0]}.json`
      jsonLink.click()
      URL.revokeObjectURL(jsonUrl)

      let textContent = '═'.repeat(60) + '\n'
      textContent += '        💕 NHỮNG LỜI TỪ TRÁI TIM 💕\n'
      textContent += '═'.repeat(60) + '\n\n'
      textContent += `Ngày xuất: ${exportData.exportDate}\n\n`
      textContent += '─'.repeat(60) + '\n\n'

      exportData.questions.forEach((item) => {
        textContent += `Câu ${item.id}: ${item.question}\n`
        textContent += '─'.repeat(60) + '\n'
        if (item.answer) {
          textContent += `${item.answer}\n\n`
        } else {
          textContent += '(Chưa có câu trả lời)\n\n'
        }
        textContent += '─'.repeat(60) + '\n\n'
      })

      textContent += '═'.repeat(60) + '\n'
      textContent += '        Với tất cả tình yêu ❤️\n'
      textContent += '═'.repeat(60) + '\n'

      const textBlob = new Blob([textContent], { type: 'text/plain;charset=utf-8' })
      const textUrl = URL.createObjectURL(textBlob)
      const textLink = document.createElement('a')
      textLink.href = textUrl
      textLink.download = `nhung-loi-tu-trai-tim-${new Date().toISOString().split('T')[0]}.txt`
      textLink.click()
      URL.revokeObjectURL(textUrl)

      setToast({ message: 'Xuất dữ liệu thành công!', type: 'success' })
    } catch (error) {
      setToast({ message: 'Có lỗi xảy ra khi xuất dữ liệu', type: 'error' })
    }
  }

  const handleImport = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result
        if (typeof content !== 'string') return

        const importData = JSON.parse(content)
        
        if (!importData.questions || !Array.isArray(importData.questions)) {
          throw new Error('File không đúng định dạng')
        }

        const newAnswers = {}
        importData.questions.forEach(item => {
          if (item.id && item.answer) {
            newAnswers[item.id] = item.answer
          }
        })

        if (Object.keys(newAnswers).length > 0) {
          if (window.confirm('Bạn có chắc muốn nhập dữ liệu này? Dữ liệu hiện tại sẽ bị thay thế.')) {
            setAnswers(newAnswers)
            setToast({ message: 'Nhập dữ liệu thành công!', type: 'success' })
          }
        } else {
          setToast({ message: 'File không chứa dữ liệu hợp lệ', type: 'error' })
        }
      } catch (error) {
        setToast({ message: 'Lỗi đọc file. Vui lòng kiểm tra lại định dạng file.', type: 'error' })
      }
    }
    reader.readAsText(file)
    event.target.value = ''
  }

  // Intro Screen
  const renderIntro = () => (
    <div className={`text-center animate-fade-in ${isTransitioning ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
      <div className="inline-block heart-animation mb-6 pulse-glow">
        <Heart className="w-20 h-20 text-pink-400 fill-pink-400" />
      </div>
      <h1 className="romantic-text text-6xl md:text-7xl font-bold text-white mb-6 text-shadow-strong">
        Những Lời Từ Trái Tim
      </h1>
      <p className="text-2xl text-white font-medium italic text-shadow-soft mb-8">
        Một hành trình qua những câu hỏi chân thành
      </p>
      <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
        Đây là những câu trả lời từ trái tim, được viết ra với tất cả sự chân thành và tình cảm. 
        Hãy cùng bước vào hành trình này để khám phá những suy nghĩ, cảm xúc và kỷ niệm...
      </p>
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={handleNext}
          className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
        >
          Bắt đầu hành trình
          <ChevronRight className="w-6 h-6" />
        </button>
        <button
          onClick={() => setViewMode('all')}
          className="flex items-center gap-2 px-8 py-4 bg-white/20 text-white rounded-xl font-semibold text-lg hover:bg-white/30 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
        >
          <List className="w-6 h-6" />
          Xem tất cả
        </button>
      </div>
      <div className="flex justify-center gap-3">
        <Sparkles className="w-6 h-6 text-yellow-300 sparkle" style={{ animationDelay: '0s' }} />
        <Sparkles className="w-6 h-6 text-pink-300 sparkle" style={{ animationDelay: '0.5s' }} />
        <Sparkles className="w-6 h-6 text-purple-300 sparkle" style={{ animationDelay: '1s' }} />
        <Sparkles className="w-6 h-6 text-rose-300 sparkle" style={{ animationDelay: '1.5s' }} />
      </div>
    </div>
  )

  // Question Screen
  const renderQuestion = (question) => {
    const isEditing = editingId === question.id
    
    return (
      <div className={`animate-fade-in ${isTransitioning ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
        <ProgressBar current={currentStep} total={questions.length} />
        
        <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-2xl mb-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg pulse-glow">
              {question.id}
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-white flex-1 leading-tight text-shadow-soft">
              {question.question}
            </h2>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <textarea
                value={tempAnswer}
                onChange={(e) => setTempAnswer(e.target.value)}
                placeholder={question.placeholder}
                className="w-full min-h-[250px] p-5 rounded-xl bg-white/95 backdrop-blur-sm border-2 border-pink-400 focus:border-pink-500 focus:outline-none focus:ring-4 focus:ring-pink-500/30 text-gray-900 text-lg leading-relaxed resize-none shadow-inner transition-all duration-300"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  onClick={() => handleSave(question.id)}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
                >
                  <Save className="w-5 h-5" />
                  Lưu lại
                </button>
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all duration-300 backdrop-blur-sm hover:shadow-lg transform hover:scale-105 active:scale-95"
                >
                  Hủy
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {answers[question.id] ? (
                <div className="p-6 rounded-xl bg-black/30 backdrop-blur-sm border border-white/20 relative overflow-hidden group">
                  <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <p className="text-white text-lg leading-relaxed whitespace-pre-wrap relative z-10 text-shadow-soft">
                    {answers[question.id]}
                  </p>
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-black/20 backdrop-blur-sm border-2 border-dashed border-white/20 hover:border-pink-400/50 transition-all duration-300">
                  <p className="text-white/70 italic text-center text-shadow-soft">
                    Chưa có câu trả lời... Hãy viết những gì trong lòng anh
                  </p>
                </div>
              )}
              <button
                onClick={() => handleEdit(question.id)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500/80 to-rose-500/80 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-rose-500 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
              >
                <Edit2 className="w-5 h-5" />
                {answers[question.id] ? 'Chỉnh sửa' : 'Viết câu trả lời'}
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              currentStep === 1
                ? 'bg-white/10 text-white/40 cursor-not-allowed'
                : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            Câu trước
          </button>
          
          <button
            onClick={() => setViewMode('all')}
            className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
          >
            <List className="w-5 h-5 inline mr-2" />
            Xem tất cả
          </button>

          {currentStep < questions.length ? (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
            >
              Câu tiếp
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 active:scale-95"
            >
              Kết thúc
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    )
  }

  // Outro Screen
  const renderOutro = () => (
    <div className={`text-center animate-fade-in ${isTransitioning ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
      <div className="inline-block heart-animation mb-6 pulse-glow">
        <Heart className="w-20 h-20 text-pink-400 fill-pink-400" />
      </div>
      <h1 className="romantic-text text-5xl md:text-6xl font-bold text-white mb-6 text-shadow-strong">
        Cảm ơn em đã lắng nghe
      </h1>
      <p className="text-xl text-white font-medium italic text-shadow-soft mb-8">
        Đây là tất cả những gì trong lòng anh
      </p>
      <div className="glass-effect rounded-2xl p-8 mb-8 max-w-2xl mx-auto">
        <p className="text-white text-lg leading-relaxed mb-6">
          Hành trình này đã kết thúc, nhưng những cảm xúc và kỷ niệm sẽ mãi ở đây. 
          Mỗi câu trả lời đều được viết ra với tất cả sự chân thành từ trái tim.
        </p>
        <div className="flex justify-center gap-3 mb-6">
          <Heart className="w-6 h-6 text-pink-400 fill-pink-400 heart-animation" style={{ animationDelay: '0s' }} />
          <Heart className="w-6 h-6 text-rose-400 fill-rose-400 heart-animation" style={{ animationDelay: '0.5s' }} />
          <Heart className="w-6 h-6 text-purple-400 fill-purple-400 heart-animation" style={{ animationDelay: '1s' }} />
        </div>
      </div>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => {
            setCurrentStep(1)
            setViewMode('journey')
          }}
          className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
        >
          Xem lại từ đầu
          <Heart className="w-5 h-5" />
        </button>
        <button
          onClick={() => setViewMode('all')}
          className="flex items-center gap-2 px-8 py-4 bg-white/20 text-white rounded-xl font-semibold text-lg hover:bg-white/30 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
        >
          <List className="w-6 h-6" />
          Xem tất cả
        </button>
      </div>
    </div>
  )

  // All Questions View
  const renderAllQuestions = () => (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-block heart-animation mb-4 pulse-glow">
          <Heart className="w-16 h-16 text-pink-400 fill-pink-400" />
        </div>
        <h1 className="romantic-text text-5xl md:text-6xl font-bold text-white mb-4 text-shadow-strong">
          Những Lời Từ Trái Tim
        </h1>
        <p className="text-xl text-white font-medium italic text-shadow-soft mb-6">
          Những câu trả lời chân thành dành cho em
        </p>
        
        <div className="flex justify-center gap-4 mb-6 flex-wrap">
          <button
            onClick={() => {
              setViewMode('journey')
              setCurrentStep(0)
            }}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500/80 to-rose-500/80 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-rose-500 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
            Hành trình
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500/80 to-red-500/80 text-white rounded-xl font-semibold hover:from-orange-500 hover:to-red-500 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 active:scale-95"
          >
            <X className="w-5 h-5" />
            Reset về mặc định
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500/80 to-rose-500/80 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-rose-500 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
          >
            <Download className="w-5 h-5" />
            Xuất dữ liệu
          </button>
          <button
            onClick={handleImport}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500/80 to-pink-500/80 text-white rounded-xl font-semibold hover:from-purple-500 hover:to-pink-500 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 active:scale-95"
          >
            <Upload className="w-5 h-5" />
            Nhập dữ liệu
          </button>
        </div>
        <div className="text-center mb-6">
          <p className="text-white/60 text-sm italic">
            💡 Để thay đổi vĩnh viễn, sửa trực tiếp trong file <code className="bg-black/30 px-2 py-1 rounded text-pink-300">src/defaultData.js</code>
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {questions.map((q, index) => {
          const isEditing = editingId === q.id
          return (
            <div
              key={q.id}
              className="glass-effect rounded-2xl p-6 md:p-8 shadow-2xl animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg hover:scale-110 transition-transform duration-300 pulse-glow">
                  {q.id}
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold text-white flex-1 leading-tight text-shadow-soft">
                  {q.question}
                </h2>
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <textarea
                    value={tempAnswer}
                    onChange={(e) => setTempAnswer(e.target.value)}
                    placeholder={q.placeholder}
                    className="w-full min-h-[200px] p-4 rounded-xl bg-white/95 backdrop-blur-sm border-2 border-pink-400 focus:border-pink-500 focus:outline-none focus:ring-4 focus:ring-pink-500/30 text-gray-900 text-lg leading-relaxed resize-none shadow-inner transition-all duration-300"
                    autoFocus
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleSave(q.id)}
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
                    >
                      <Save className="w-5 h-5" />
                      Lưu lại
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all duration-300 backdrop-blur-sm hover:shadow-lg transform hover:scale-105 active:scale-95"
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {answers[q.id] ? (
                    <div className="p-6 rounded-xl bg-black/30 backdrop-blur-sm border border-white/20 relative overflow-hidden group">
                      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <p className="text-white text-lg leading-relaxed whitespace-pre-wrap relative z-10 text-shadow-soft">
                        {answers[q.id]}
                      </p>
                    </div>
                  ) : (
                    <div className="p-6 rounded-xl bg-black/20 backdrop-blur-sm border-2 border-dashed border-white/20 hover:border-pink-400/50 transition-all duration-300">
                      <p className="text-white/70 italic text-center text-shadow-soft">
                        Chưa có câu trả lời... Hãy viết những gì trong lòng anh
                      </p>
                    </div>
                  )}
                  <button
                    onClick={() => handleEdit(q.id)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500/80 to-rose-500/80 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-rose-500 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 active:scale-95"
                  >
                    <Edit2 className="w-5 h-5" />
                    {answers[q.id] ? 'Chỉnh sửa' : 'Viết câu trả lời'}
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="text-center mt-12 mb-8">
        <p className="romantic-text text-2xl text-white font-medium italic text-shadow-strong">
          Với tất cả tình yêu
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <Heart className="w-5 h-5 text-pink-400 fill-pink-400 heart-animation" style={{ animationDelay: '0s' }} />
          <Heart className="w-5 h-5 text-rose-400 fill-rose-400 heart-animation" style={{ animationDelay: '0.5s' }} />
          <Heart className="w-5 h-5 text-purple-400 fill-purple-400 heart-animation" style={{ animationDelay: '1s' }} />
          <Heart className="w-5 h-5 text-pink-300 fill-pink-300 heart-animation" style={{ animationDelay: '1.5s' }} />
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen py-8 px-4 relative z-10">
      <FloatingHearts />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
      <div className="max-w-4xl mx-auto relative z-10">
        {viewMode === 'all' ? (
          renderAllQuestions()
        ) : currentStep === 0 ? (
          renderIntro()
        ) : currentStep > questions.length ? (
          renderOutro()
        ) : (
          renderQuestion(questions[currentStep - 1])
        )}
      </div>
    </div>
  )
}

export default App
