import React, { useEffect, useState } from 'react';
import { Plus, BarChart3, FileText } from 'lucide-react';
import api from '../../services/api';

function SurveysPage() {
  const [surveys, setSurveys] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([{ text: '' }]);

  const fetchSurveys = async () => {
    try {
      const res = await api.get('/surveys/active');
      setSurveys(res.data.surveys || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchSurveys(); }, []);

  const addQuestion = () => setQuestions(q => [...q, { text: '' }]);
  const updateQuestion = (i, val) => {
    const q = [...questions];
    q[i].text = val;
    setQuestions(q);
  };

  const createSurvey = async () => {
    try {
      const payload = { title, questions };
      await api.post('/surveys/create', payload);
      setShowCreate(false);
      setTitle('');
      setQuestions([{ text: '' }]);
      fetchSurveys();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-primary-100 rounded-lg">
            <FileText className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Activity Analysis</h1>
            <p className="text-neutral-600">Create activities and view student participation</p>
          </div>
        </div>
        <button className="btn-primary inline-flex items-center" onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Survey
        </button>
      </div>

      {showCreate && (
        <div className="card">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Create Activity</h3>
          <div className="space-y-4">
            <input className="form-input" placeholder="Activity title" value={title} onChange={e => setTitle(e.target.value)} />
            <div className="space-y-3">
              {questions.map((q, i) => (
                <input key={i} className="form-input" placeholder={`Prompt ${i+1}`} value={q.text} onChange={e => updateQuestion(i, e.target.value)} />
              ))}
              <button className="btn-outline" onClick={addQuestion}>Add Question</button>
            </div>
            <div className="flex space-x-2">
              <button className="btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
              <button className="btn-primary" onClick={createSurvey}>Create</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {surveys.map(s => (
          <div key={s._id} className="card">
            <h3 className="font-semibold text-neutral-900 mb-2">{s.title}</h3>
            <p className="text-sm text-neutral-600 mb-4">{s.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-500">{(s.questions||[]).length} questions</span>
              <a href={`/app/counselor/activities/${s._id}/results`} className="btn-outline inline-flex items-center">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Results
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SurveysPage;


