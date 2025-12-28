import { useState } from 'react';
import { Plus, X, Calendar, Clock } from 'lucide-react';
import type { Subject } from '../../types';
import { format } from 'date-fns';
import Mascot from '../Mascot';

interface ScheduleFormProps {
  classLevel?: number;
  onSubmit: (subjects: Subject[], dailyHours: number, startDate: string) => void;
  onCancel: () => void;
}

export default function ScheduleForm({ onSubmit, onCancel }: ScheduleFormProps) {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: 'subject-1', name: '', numberOfTopics: 0, totalPages: 0, examDate: '' },
  ]);
  const [dailyHours, setDailyHours] = useState(2);
  const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  
  const addSubject = () => {
    setSubjects([
      ...subjects,
      { id: `subject-${Date.now()}`, name: '', numberOfTopics: 0, totalPages: 0, examDate: '' },
    ]);
  };
  
  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };
  
  const updateSubject = (id: string, field: keyof Subject, value: string | number) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validSubjects = subjects.filter(s => 
      s.name.trim() && s.totalPages > 0 && s.examDate
    );
    
    if (validSubjects.length === 0) {
      alert('Please add at least one valid subject.');
      return;
    }
    
    onSubmit(validSubjects, dailyHours, startDate);
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="card bg-white">
        <div className="text-center mb-6">
          <Mascot 
            message="Let's plan your studies! Add all your subjects below." 
            mood="excited"
            size="medium"
          />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center justify-center gap-3">
          <Calendar className="w-8 h-8 text-blue-600" />
          Create Your Study Schedule
        </h2>
        
        {/* Subjects */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-700">Your Subjects</h3>
            <button
              type="button"
              onClick={addSubject}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Subject</span>
            </button>
          </div>
          
          {subjects.map((subject, index) => (
            <div key={subject.id} className="card bg-gray-50 border-2 border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-bold text-gray-800">Subject {index + 1}</h4>
                {subjects.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSubject(subject.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <X className="w-6 h-6" />
                  </button>
                )}
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject Name *
                  </label>
                  <input
                    type="text"
                    value={subject.name}
                    onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                    placeholder="e.g., Math, Science, Amharic"
                    className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Topics/Chapters
                  </label>
                  <input
                    type="number"
                    value={subject.numberOfTopics || ''}
                    onChange={(e) => updateSubject(subject.id, 'numberOfTopics', parseInt(e.target.value) || 0)}
                    min="0"
                    className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Total Pages in Book *
                  </label>
                  <input
                    type="number"
                    value={subject.totalPages || ''}
                    onChange={(e) => updateSubject(subject.id, 'totalPages', parseInt(e.target.value) || 0)}
                    min="1"
                    className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Exam Date *
                  </label>
                  <input
                    type="date"
                    value={subject.examDate}
                    onChange={(e) => updateSubject(subject.id, 'examDate', e.target.value)}
                    min={startDate}
                    className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Daily Study Hours */}
        <div className="mb-6">
          <label className="block text-xl font-bold text-gray-800 mb-4 flex items-center gap-3">
            <Clock className="w-6 h-6 text-green-600" />
            Daily Available Study Hours: {dailyHours} hours
          </label>
          <input
            type="range"
            min="1"
            max="4"
            value={dailyHours}
            onChange={(e) => setDailyHours(parseInt(e.target.value))}
            className="w-full h-4 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>1 hour</span>
            <span>2 hours</span>
            <span>3 hours</span>
            <span>4 hours</span>
          </div>
        </div>
        
        {/* Start Date */}
        <div className="mb-6">
          <label className="block text-xl font-bold text-gray-800 mb-2">
            Preferred Study Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            min={format(new Date(), 'yyyy-MM-dd')}
            className="w-full px-4 py-3 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500 text-lg"
          />
        </div>
        
        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 btn-primary"
          >
            Generate Smart Schedule 🎯
          </button>
        </div>
      </div>
    </form>
  );
}

