import React, { useState, useEffect } from 'react';

function App() {
  // LocalStorage'dan verileri çekme veya boş dizi atama
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('haydos_todos');
    return savedTodos ? JSON.parse(savedTodos) : [
      { id: 1, text: "Karam'a mama ver ve yürüyüşe çıkar", completed: false },
      { id: 2, text: "Sahiplendirme ilanı için 3 fotoğraf yükle", completed: true }
    ];
  });

  const [newTodo, setNewTodo] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Veri her değiştiğinde LocalStorage'a kaydetme
  useEffect(() => {
    localStorage.setItem('haydos_todos', JSON.stringify(todos));
  }, [todos]);

  // 1. EKLEME İŞLEMİ (Create)
  const addTodo = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const item = {
      id: Date.now(),
      text: newTodo,
      completed: false
    };
    setTodos([...todos, item]);
    setNewTodo("");
  };

  // 2. SİLME İŞLEMİ (Delete)
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 3. GÜNCELLEME İŞLEMİ (Update - Durum Değiştirme)
  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // 3. GÜNCELLEME İŞLEMİ (Update - Metin Düzenleme)
  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: editText } : todo
    ));
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6 font-sans">
      {/* Header */}
      <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-purple-700 tracking-wide">HAYDOS Panel</h1>
          <p className="text-sm text-gray-500">Günlük Görev & Pati Puan Takibi</p>
        </div>
        <div className="bg-amber-500 text-white font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
          🔥 5 Gün
        </div>
      </div>

      {/* Görev Ekleme Formu */}
      <form onSubmit={addTodo} className="w-full max-w-md flex gap-2 mb-6">
        <input 
          type="text" 
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Yeni bir Haydos görevi ekle..." 
          className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 bg-white shadow-sm"
        />
        <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-3 rounded-xl transition shadow-sm">
          Ekle
        </button>
      </form>

      {/* Görev Listesi (Listeleme İşlemi) */}
      <div className="w-full max-w-md bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
        <h2 className="text-lg font-bold text-gray-700 px-2">Günün Görevleri ({todos.length})</h2>
        
        {todos.length === 0 ? (
          <p className="text-gray-400 text-center py-4 text-sm">Harika! Tüm görevler tamamlandı. 🐾</p>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 gap-2">
              <div className="flex items-center gap-3 flex-1">
                <input 
                  type="checkbox" 
                  checked={todo.completed} 
                  onChange={() => toggleComplete(todo.id)}
                  className="w-5 h-5 accent-purple-600 rounded cursor-pointer"
                />
                
                {editingId === todo.id ? (
                  <input 
                    type="text" 
                    value={editText} 
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 border-b border-purple-500 bg-transparent focus:outline-none py-0.5 text-gray-700"
                  />
                ) : (
                  <span className={`text-gray-700 text-sm font-medium ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                    {todo.text}
                  </span>
                )}
              </div>

              {/* Aksiyon Butonları */}
              <div className="flex gap-1">
                {editingId === todo.id ? (
                  <button onClick={() => saveEdit(todo.id)} className="text-green-600 hover:bg-green-50 p-2 rounded-lg text-sm font-bold">Kaydet</button>
                ) : (
                  <button onClick={() => startEdit(todo)} className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg text-sm">✏️</button>
                )}
                <button onClick={() => deleteTodo(todo.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg text-sm">🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;