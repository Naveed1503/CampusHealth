import React, { useState } from 'react';
import { Heart, CheckCircle, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

function ScreeningPage() {
  const [selectedScreening, setSelectedScreening] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const { t } = useLanguage();

  const screenings = {
    phq9: {
      name: 'PHQ-9',
      description: 'Patient Health Questionnaire-9 for depression screening',
      duration: '2-3 min',
      questions: 9,
      icon: Heart,
      color: 'danger',
      questions: [
        'Little interest or pleasure in doing things',
        'Feeling down, depressed, or hopeless',
        'Trouble falling or staying asleep, or sleeping too much',
        'Feeling tired or having little energy',
        'Poor appetite or overeating',
        'Feeling bad about yourself - or that you are a failure or have let yourself or your family down',
        'Trouble concentrating on things, such as reading the newspaper or watching television',
        'Moving or speaking so slowly that other people could have noticed, or the opposite - being so fidgety or restless that you have been moving around a lot more than usual',
        'Thoughts that you would be better off dead, or of hurting yourself'
      ]
    },
    gad7: {
      name: 'GAD-7',
      description: 'Generalized Anxiety Disorder-7 for anxiety screening',
      duration: '2-3 min',
      questions: 7,
      icon: TrendingUp,
      color: 'warning',
      questions: [
        'Feeling nervous, anxious, or on edge',
        'Not being able to stop or control worrying',
        'Worrying too much about different things',
        'Trouble relaxing',
        'Being so restless that it is hard to sit still',
        'Becoming easily annoyed or irritable',
        'Feeling afraid, as if something awful might happen'
      ]
    },
    pss10: {
      name: 'PSS-10',
      description: 'Perceived Stress Scale-10 for stress assessment',
      duration: '3-4 min',
      questions: 10,
      icon: CheckCircle,
      color: 'success',
      questions: [
        'In the last month, how often have you been upset because of something that happened unexpectedly?',
        'In the last month, how often have you felt that you were unable to control the important things in your life?',
        'In the last month, how often have you felt nervous and stressed?',
        'In the last month, how often have you felt confident about your ability to handle your personal problems?',
        'In the last month, how often have you felt that things were going your way?',
        'In the last month, how often have you found that you could not cope with all the things that you had to do?',
        'In the last month, how often have you been able to control irritations in your life?',
        'In the last month, how often have you felt that you were on top of things?',
        'In the last month, how often have you been angered because of things that were outside of your control?',
        'In the last month, how often have you felt difficulties were piling up so high that you could not overcome them?'
      ]
    }
  };

  const startScreening = (screeningType) => {
    setSelectedScreening(screeningType);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswer = (questionIndex, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < screenings[selectedScreening].questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Complete screening
      console.log('Screening completed:', answers);
      alert('Screening completed! Your results have been saved.');
      setSelectedScreening(null);
      setCurrentQuestion(0);
      setAnswers({});
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  if (selectedScreening) {
    const screening = screenings[selectedScreening];
    const currentAnswer = answers[currentQuestion] || 0;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-3 bg-${screening.color}-100 rounded-lg`}>
              <screening.icon className={`h-6 w-6 text-${screening.color}-600`} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">{screening.name}</h1>
              <p className="text-neutral-600">{screening.description}</p>
            </div>
          </div>
          <button
            onClick={() => setSelectedScreening(null)}
            className="text-neutral-500 hover:text-neutral-700"
          >
            ✕
          </button>
        </div>

        <div className="card">
          <div className="mb-4">
            <div className="flex justify-between text-sm text-neutral-600 mb-2">
              <span>Question {currentQuestion + 1} of {screening.questions.length}</span>
              <span>{Math.round(((currentQuestion + 1) / screening.questions.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / screening.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-neutral-900 mb-4">
              {screening.questions[currentQuestion]}
            </h3>
            
            <div className="space-y-3">
              {[
                'Not at all',
                'Several days',
                'More than half the days',
                'Nearly every day'
              ].map((option, index) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    value={index}
                    checked={currentAnswer === index}
                    onChange={() => handleAnswer(currentQuestion, index)}
                    className="form-radio"
                  />
                  <span className="text-neutral-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={nextQuestion}
              disabled={currentAnswer === undefined}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
            >
              {currentQuestion === screening.questions.length - 1 ? 'Complete' : 'Next'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="p-4 bg-danger-100 rounded-xl">
          <Heart className="h-8 w-8 text-danger-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Mental Health Screening</h1>
          <p className="text-neutral-600 text-lg">Assess your mental health with validated tools</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {Object.entries(screenings).map(([key, screening]) => {
          const Icon = screening.icon;
          return (
            <div key={key} className="card h-full flex flex-col">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`p-3 bg-${screening.color}-100 rounded-xl`}>
                  <Icon className={`h-6 w-6 text-${screening.color}-600`} />
                </div>
                <h3 className="font-semibold text-neutral-900 text-xl">{screening.name}</h3>
              </div>
              <p className="text-neutral-600 mb-6 leading-relaxed flex-1">
                {screening.description}
              </p>
              <div className="flex items-center justify-between text-sm text-neutral-500 mb-6">
                <span className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  {screening.duration}
                </span>
                <span className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  {screening.questions} questions
                </span>
              </div>
              <button 
                onClick={() => startScreening(key)}
                className="w-full btn-primary hover:scale-105 transition-transform py-3 text-lg"
              >
                Take Screening
              </button>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Recent Screenings</h2>
        <div className="text-center py-12 text-neutral-500">
          <Heart className="h-16 w-16 mx-auto mb-6 text-neutral-300" />
          <p className="text-lg mb-2">No screenings completed yet</p>
          <p className="text-base">Take your first screening to get started</p>
        </div>
      </div>
    </div>
  );
}

export default ScreeningPage;
