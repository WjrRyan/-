import React, { useState } from 'react';
import { Course, Session } from '../types';
import { Plus, Trash2, Edit2, Save, X, Calendar, MapPin, Clock, Link as LinkIcon } from 'lucide-react';

interface AdminPanelProps {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ courses, setCourses }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Course>>({});

  // Handlers
  const handleDelete = (id: string) => {
    if (confirm('确定要删除这门课程吗？')) {
      setCourses(prev => prev.filter(c => c.id !== id));
    }
  };

  const startEdit = (course?: Course) => {
    if (course) {
      setEditingId(course.id);
      setEditForm(JSON.parse(JSON.stringify(course))); // Deep copy
    } else {
      setEditingId('new');
      setEditForm({
        id: `c${Date.now()}`,
        category: '新分类',
        title: '新课程',
        audience: '全员',
        audienceType: 'all',
        iconType: 'puzzle',
        sessions: []
      });
    }
  };

  const saveEdit = () => {
    if (editingId === 'new') {
      setCourses(prev => [...prev, editForm as Course]);
    } else {
      setCourses(prev => prev.map(c => c.id === editingId ? editForm as Course : c));
    }
    setEditingId(null);
    setEditForm({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  // Form Field Updates
  const updateField = (field: keyof Course, value: any) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  // Session Management
  const addSession = () => {
    const newSession: Session = { month: 1, duration: '2H', location: 'SH', type: 'offline' };
    setEditForm(prev => ({
      ...prev,
      sessions: [...(prev.sessions || []), newSession]
    }));
  };

  const removeSession = (index: number) => {
    setEditForm(prev => ({
      ...prev,
      sessions: prev.sessions?.filter((_, i) => i !== index)
    }));
  };

  const updateSession = (index: number, field: keyof Session, value: any) => {
    const updatedSessions = [...(editForm.sessions || [])];
    updatedSessions[index] = { ...updatedSessions[index], [field]: value };
    setEditForm(prev => ({ ...prev, sessions: updatedSessions }));
  };

  // Render Edit Form
  if (editingId) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
          <h2 className="text-xl font-bold text-gray-800">{editingId === 'new' ? '新增课程' : '编辑课程'}</h2>
          <div className="flex space-x-3">
            <button onClick={cancelEdit} className="px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition-colors">取消</button>
            <button onClick={saveEdit} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors flex items-center">
              <Save className="w-4 h-4 mr-2" /> 保存
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">课程名称</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 rounded p-2 text-sm focus:border-blue-500 outline-none"
              value={editForm.title || ''}
              onChange={e => updateField('title', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">分类</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 rounded p-2 text-sm focus:border-blue-500 outline-none"
              value={editForm.category || ''}
              onChange={e => updateField('category', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">受众群体</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 rounded p-2 text-sm focus:border-blue-500 outline-none"
              value={editForm.audience || ''}
              onChange={e => updateField('audience', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">受众类型 (Color Tag)</label>
            <select 
              className="w-full border border-gray-300 rounded p-2 text-sm focus:border-blue-500 outline-none"
              value={editForm.audienceType || 'all'}
              onChange={e => updateField('audienceType', e.target.value)}
            >
              <option value="all">全员 (Blue)</option>
              <option value="senior">资深管理者 (Orange)</option>
              <option value="manager">管理者 (Green)</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-gray-700">排期列表 ({editForm.sessions?.length})</h3>
            <button onClick={addSession} className="text-xs flex items-center text-blue-600 hover:text-blue-800 font-medium">
              <Plus className="w-3 h-3 mr-1" /> 添加排期
            </button>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            {editForm.sessions?.length === 0 && <p className="text-sm text-gray-400 text-center py-4">暂无排期</p>}
            {editForm.sessions?.map((session, idx) => (
              <div key={idx} className="flex flex-wrap items-center gap-3 bg-white p-3 rounded shadow-sm border border-gray-100">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-3 h-3 text-gray-400" />
                  <select 
                    className="border border-gray-200 rounded text-xs p-1"
                    value={session.month}
                    onChange={e => updateSession(idx, 'month', parseInt(e.target.value))}
                  >
                    {Array.from({length: 12}, (_, i) => (
                      <option key={i+1} value={i+1}>{i+1}月</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <input 
                    type="text" 
                    className="w-16 border border-gray-200 rounded text-xs p-1"
                    placeholder="时长"
                    value={session.duration}
                    onChange={e => updateSession(idx, 'duration', e.target.value)}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <input 
                    type="text" 
                    className="w-16 border border-gray-200 rounded text-xs p-1"
                    placeholder="地点"
                    value={session.location}
                    onChange={e => updateSession(idx, 'location', e.target.value)}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <LinkIcon className="w-3 h-3 text-gray-400" />
                  <input 
                    type="text" 
                    className="w-24 border border-gray-200 rounded text-xs p-1"
                    placeholder="资源链接"
                    value={session.link || ''}
                    onChange={e => updateSession(idx, 'link', e.target.value)}
                  />
                </div>

                <select 
                  className="border border-gray-200 rounded text-xs p-1"
                  value={session.type}
                  onChange={e => updateSession(idx, 'type', e.target.value)}
                >
                  <option value="offline">线下</option>
                  <option value="online">线上</option>
                </select>

                <div className="flex items-center space-x-1 ml-auto">
                   <input 
                    type="checkbox"
                    id={`en-${idx}`}
                    checked={session.isEnglish || false}
                    onChange={e => updateSession(idx, 'isEnglish', e.target.checked)}
                   />
                   <label htmlFor={`en-${idx}`} className="text-xs text-gray-500">English</label>
                </div>

                <button onClick={() => removeSession(idx)} className="text-red-400 hover:text-red-600 ml-2">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Render List View
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
        <div>
          <h2 className="text-lg font-bold text-gray-800">课程数据管理</h2>
          <p className="text-sm text-gray-500 mt-1">管理课程内容、排期及相关信息</p>
        </div>
        <button 
          onClick={() => startEdit()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center shadow-sm"
        >
          <Plus className="w-4 h-4 mr-2" /> 新增课程
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
              <th className="p-4 font-semibold">课程名称</th>
              <th className="p-4 font-semibold">分类</th>
              <th className="p-4 font-semibold">受众</th>
              <th className="p-4 font-semibold text-center">排期数</th>
              <th className="p-4 font-semibold text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {courses.map(course => (
              <tr key={course.id} className="hover:bg-gray-50 transition-colors group">
                <td className="p-4">
                  <div className="font-medium text-gray-900">{course.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5 md:hidden">{course.category}</div>
                </td>
                <td className="p-4 text-sm text-gray-600">{course.category}</td>
                <td className="p-4">
                  <span className="inline-block px-2 py-1 rounded bg-gray-100 text-xs text-gray-600">
                    {course.audience}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">
                    {course.sessions.length}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => startEdit(course)}
                      className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="编辑"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(course.id)}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;