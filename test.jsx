```jsx
import React, { useState, useEffect } from 'react';

const App = () => {
  const [userRole, setUserRole] = useState(null);
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const [bookingForm, setBookingForm] = useState({ groupNumber: '', studentList: '' });
  const [newProject, setNewProject] = useState({ title: '', description: '', category: '' });
  const [projects, setProjects] = useState([
    { id: 1, title: 'Разработка мобильного приложения для логистики', description: 'Создание кроссплатформенного приложения для отслеживания грузов', category: 'IT', status: 'available' },
    { id: 2, title: 'Оптимизация железнодорожных маршрутов', description: 'Анализ и предложение оптимальных маршрутов для грузоперевозок', category: 'Логистика', status: 'available' },
    { id: 3, title: 'Маркетинговая стратегия для РЖД', description: 'Разработка комплексной маркетинговой стратегии для привлечения пассажиров', category: 'Маркетинг', status: 'booked' },
    { id: 4, title: 'Анализ безопасности на железнодорожных переездах', description: 'Исследование и предложения по улучшению безопасности', category: 'Инфраструктура', status: 'available' },
    { id: 5, title: 'Цифровизация документооборота в транспортной компании', description: 'Разработка системы электронного документооборота', category: 'IT', status: 'available' }
  ]);
  const [bookings, setBookings] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [confirmBooking, setConfirmBooking] = useState(null);

  const handleLogin = (role) => {
    setUserRole(role);
    setActiveTab('projects');
  };

  const handleLogout = () => {
    setUserRole(null);
    setSelectedProject(null);
    setBookingForm({ groupNumber: '', studentList: '' });
    setActiveTab('projects');
    setShowBookingModal(false);
    setConfirmBooking(null);
  };

  const handleConfirmBooking = (project) => {
    setConfirmBooking(project);
    setShowBookingModal(true);
  };

  const handleBookingConfirmation = (confirm) => {
    if (confirm) {
      setSelectedProject(confirmBooking);
    } else {
      setSelectedProject(null);
    }
    setShowBookingModal(false);
    setConfirmBooking(null);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (selectedProject && bookingForm.groupNumber && bookingForm.studentList) {
      const booking = {
        id: Date.now(),
        projectId: selectedProject.id,
        projectName: selectedProject.title,
        groupNumber: bookingForm.groupNumber,
        studentList: bookingForm.studentList,
        timestamp: new Date().toLocaleString(),
        studentRole: true
      };
      setBookings([...bookings, booking]);
      
      // Обновляем статус проекта
      setProjects(projects.map(p => 
        p.id === selectedProject.id ? { ...p, status: 'booked' } : p
      ));
      
      alert('Проект успешно забронирован! Информация отправлена преподавателю.');
      setSelectedProject(null);
      setActiveTab('my-projects');
    }
  };

  const handleNewProjectSubmit = (e) => {
    e.preventDefault();
    if (newProject.title && newProject.description && newProject.category) {
      const project = {
        id: projects.length + 1,
        title: newProject.title,
        description: newProject.description,
        category: newProject.category,
        status: 'available'
      };
      setProjects([...projects, project]);
      setNewProject({ title: '', description: '', category: '' });
      alert('Новая тема проекта успешно добавлена!');
      setActiveTab('projects');
    }
  };

  const availableProjects = projects.filter(p => p.status === 'available');
  const bookedProjects = projects.filter(p => p.status === 'booked');

  // Получаем проекты, забронированные текущим студентом
  const myProjects = bookings.filter(booking => booking.studentRole);

  // Определяем доступные вкладки в зависимости от роли
  const getTabs = () => {
    const tabs = [{ id: 'projects', label: 'Список проектов' }];
    
    if (userRole === 'student') {
      tabs.push({ id: 'my-projects', label: 'Мои проекты' });
    }
    
    if (userRole === 'admin') {
      tabs.push({ id: 'add-project', label: 'Добавление проекта' });
    }
    
    if (userRole === 'teacher') {
      tabs.push({ id: 'booked-projects', label: 'Выбранные проекты' });
    }
    
    return tabs;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Список проектов</h2>
            
            {/* Available Projects */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Доступные проекты</h3>
              {availableProjects.length > 0 ? (
                <div className="space-y-4">
                  {availableProjects.map(project => (
                    <div 
                      key={project.id} 
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                    >
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                        <div className="mb-4 md:mb-0 md:mr-4 flex-grow">
                          <h4 className="font-bold text-lg text-gray-800">{project.title}</h4>
                          <p className="text-gray-600 mt-2">{project.description}</p>
                          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full mt-2">
                            {project.category}
                          </span>
                        </div>
                        <div className="flex flex-col items-start md:items-end space-y-2">
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                            Доступен
                          </span>
                          {userRole === 'student' && (
                            <button
                              onClick={() => handleConfirmBooking(project)}
                              className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"
                            >
                              Забронировать
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">Нет доступных проектов</p>
              )}
            </div>

            {/* Booked Projects */}
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Забронированные проекты</h3>
              {bookedProjects.length > 0 ? (
                <div className="space-y-4">
                  {bookedProjects.map(project => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-lg text-gray-800">{project.title}</h4>
                          <p className="text-gray-600 mt-2">{project.description}</p>
                          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full mt-2">
                            {project.category}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                            Забронирован
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">Нет забронированных проектов</p>
              )}
            </div>
          </div>
        );
      
      case 'add-project':
        if (userRole !== 'admin') return null;
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Добавить новую тему проекта</h2>
            <form onSubmit={handleNewProjectSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Название проекта</label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Введите название проекта"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="4"
                  placeholder="Опишите проект подробно"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Категория</label>
                <select
                  value={newProject.category}
                  onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                >
                  <option value="">Выберите категорию</option>
                  <option value="IT">IT</option>
                  <option value="Логистика">Логистика</option>
                  <option value="Маркетинг">Маркетинг</option>
                  <option value="Инфраструктура">Инфраструктура</option>
                  <option value="Другое">Другое</option>
                </select>
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition font-medium"
              >
                Добавить проект
              </button>
            </form>
          </div>
        );
      
      case 'booked-projects':
        if (userRole !== 'teacher') return null;
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Забронированные проекты</h2>
            {bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking, index) => (
                  <div key={booking.id} className="border border-gray-200 rounded-lg p-4 bg-green-50">
                    <h4 className="font-bold text-gray-800 text-lg">{booking.projectName}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-sm text-gray-600"><span className="font-semibold">Группа:</span> {booking.groupNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600"><span className="font-semibold">Дата:</span> {booking.timestamp}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-gray-600"><span className="font-semibold">Список студентов:</span></p>
                      <p className="text-sm text-gray-700 mt-1">{booking.studentList}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-lg">Нет забронированных проектов</p>
            )}
          </div>
        );
      
      case 'my-projects':
        if (userRole !== 'student') return null;
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Мои проекты</h2>
            {myProjects.length > 0 ? (
              <div className="space-y-4">
                {myProjects.map((booking, index) => (
                  <div key={booking.id} className="border border-gray-200 rounded-lg p-4 bg-blue-50">
                    <h4 className="font-bold text-gray-800 text-lg">{booking.projectName}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-sm text-gray-600"><span className="font-semibold">Группа:</span> {booking.groupNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600"><span className="font-semibold">Дата бронирования:</span> {booking.timestamp}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-gray-600"><span className="font-semibold">Состав команды:</span></p>
                      <p className="text-sm text-gray-700 mt-1">{booking.studentList}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-lg">У вас пока нет забронированных проектов</p>
            )}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-4">
        {/* Header with Auth in top right */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Витрина проектной деятельности ИУЦТ РУТ(МИИТ)</h1>
          </div>
          
          {/* Authentication in top right corner */}
          <div className="bg-white rounded-lg shadow-md p-3 min-w-[200px]">
            {!userRole ? (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700 mb-2">Войти как:</p>
                <div className="flex flex-col space-y-2">
                  <button 
                    onClick={() => handleLogin('student')} 
                    className="px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"
                  >
                    Студент
                  </button>
                  <button 
                    onClick={() => handleLogin('teacher')} 
                    className="px-3 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition"
                  >
                    Преподаватель
                  </button>
                  <button 
                    onClick={() => handleLogin('admin')} 
                    className="px-3 py-2 bg-purple-500 text-white text-sm rounded hover:bg-purple-600 transition"
                  >
                    Администратор
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">
                  Вход выполнен: <span className="font-bold capitalize">{userRole === 'student' ? 'Студент' : userRole === 'teacher' ? 'Преподаватель' : 'Администратор'}</span>
                </p>
                <button 
                  onClick={handleLogout} 
                  className="w-full px-3 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition"
                >
                  Выйти
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Navigation Tabs */}
        {userRole && (
          <div className="mb-6">
            <nav className="bg-white rounded-lg shadow-md p-2">
              <div className="flex flex-wrap gap-2">
                {getTabs().map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                      activeTab === tab.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </nav>
          </div>
        )}

        {/* Main Content */}
        <div className="mb-8">
          {renderContent()}
        </div>

        {/* Booking Confirmation Modal */}
        {showBookingModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-bold mb-4">Подтверждение бронирования</h3>
              <p className="mb-6">Вы уверены, что хотите забронировать тему: <span className="font-semibold">{confirmBooking?.title}</span>?</p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => handleBookingConfirmation(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
                >
                  Отмена
                </button>
                <button
                  onClick={() => handleBookingConfirmation(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                  Да, забронировать
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Booking Form for Students */}
        {userRole === 'student' && selectedProject && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Заполните информацию о группе</h3>
            <p className="text-gray-600 mb-4">Проект: <span className="font-semibold">{selectedProject.title}</span></p>
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Номер группы</label>
                <input
                  type="text"
                  value={bookingForm.groupNumber}
                  onChange={(e) => setBookingForm({...bookingForm, groupNumber: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Например: ИСТ-221"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Список студентов группы</label>
                <textarea
                  value={bookingForm.studentList}
                  onChange={(e) => setBookingForm({...bookingForm, studentList: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="4"
                  placeholder="Введите ФИО всех участников группы через запятую"
                  required
                />
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition font-medium"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition font-medium"
                >
                  Подтвердить бронирование
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Intro Text */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <p className="text-gray-700 leading-relaxed">
            С 2021 года в Российском университете транспорта во все учебные планы специалитета и бакалавриата внедрена новая дисциплина - «Проектная деятельность». 
            Данная образовательная модель позволяет студенту критически, логически и аналитически мыслить, выявлять и решать проблемные задачи, обобщать и выделять главное.
            Студенты ИУЦТ РУТ(МИИТ) приобретают важные навыки командной работы и деловой коммуникации. Изучают пользователя и индустрию через проектирование и апробирование принципиально нового решения, которое позволяет получить навыки эффективного взаимодействовать с коллегами и партнерами, почувствовать ценность проектного подхода. Идеи для проектов может предложить любая внешняя организация, а также любой студент или сотрудник РУТ (МИИТ).
          </p>
        </div>

        {/* Footer */}
        <footer className="bg-white rounded-lg shadow-md p-4">
          <p className="text-center text-gray-600 text-sm">
            Витрина проектной деятельности ИУЦТ РУТ(МИИТ) © {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
```
