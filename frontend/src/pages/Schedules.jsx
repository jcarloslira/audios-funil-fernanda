import React, { useState } from 'react';
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Edit2,
  Trash2,
  Phone,
  MessageSquare
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { mockSchedules } from '../data/mock';

const Schedules = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('week');
  
  const schedules = [
    { id: '1', client: 'João Mendes', service: 'Consulta', date: '2025-01-30', time: '09:00', status: 'confirmed', phone: '+55 81 99999-0001' },
    { id: '2', client: 'Paula Reis', service: 'Corte de Cabelo', date: '2025-01-30', time: '10:30', status: 'confirmed', phone: '+55 81 99999-0002' },
    { id: '3', client: 'Roberto Silva', service: 'Avaliação', date: '2025-01-30', time: '14:00', status: 'pending', phone: '+55 81 99999-0003' },
    { id: '4', client: 'Ana Carolina', service: 'Revisão', date: '2025-01-30', time: '15:30', status: 'confirmed', phone: '+55 81 99999-0004' },
    { id: '5', client: 'Carlos Lima', service: 'Consulta', date: '2025-01-31', time: '09:00', status: 'confirmed', phone: '+55 81 99999-0005' },
    { id: '6', client: 'Maria Santos', service: 'Tratamento', date: '2025-01-31', time: '11:00', status: 'cancelled', phone: '+55 81 99999-0006' },
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed':
        return <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Confirmado</span>;
      case 'pending':
        return <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Pendente</span>;
      case 'cancelled':
        return <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full flex items-center gap-1"><XCircle className="w-3 h-3" /> Cancelado</span>;
      default:
        return null;
    }
  };

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

  const getWeekDates = () => {
    const dates = [];
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Agendamentos</h1>
          <p className="text-gray-400 text-sm">Sistema de agendamento inteligente 24/7</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Novo Agendamento
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Hoje</p>
              <p className="text-xl font-bold text-white">4</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Confirmados</p>
              <p className="text-xl font-bold text-white">12</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Pendentes</p>
              <p className="text-xl font-bold text-white">3</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Esta Semana</p>
              <p className="text-xl font-bold text-white">18</p>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Header */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                const newDate = new Date(currentDate);
                newDate.setDate(currentDate.getDate() - 7);
                setCurrentDate(newDate);
              }}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="text-white font-medium">
              {currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
            </h3>
            <button 
              onClick={() => {
                const newDate = new Date(currentDate);
                newDate.setDate(currentDate.getDate() + 7);
                setCurrentDate(newDate);
              }}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant={view === 'day' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setView('day')}
              className={view === 'day' ? 'bg-purple-600' : 'bg-transparent border-gray-700 text-gray-300'}
            >
              Dia
            </Button>
            <Button 
              variant={view === 'week' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setView('week')}
              className={view === 'week' ? 'bg-purple-600' : 'bg-transparent border-gray-700 text-gray-300'}
            >
              Semana
            </Button>
            <Button 
              variant={view === 'month' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setView('month')}
              className={view === 'month' ? 'bg-purple-600' : 'bg-transparent border-gray-700 text-gray-300'}
            >
              Mês
            </Button>
          </div>
        </div>

        {/* Week View */}
        <div className="grid grid-cols-8 gap-2">
          {/* Time Column */}
          <div className="text-right pr-2">
            <div className="h-12" /> {/* Header spacer */}
            {timeSlots.map((time) => (
              <div key={time} className="h-16 text-gray-500 text-xs flex items-start justify-end pr-2 pt-1">
                {time}
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {weekDates.map((date, dayIndex) => {
            const isToday = date.toDateString() === new Date().toDateString();
            const dateStr = date.toISOString().split('T')[0];
            const daySchedules = schedules.filter(s => s.date === dateStr);

            return (
              <div key={dayIndex} className="flex-1">
                {/* Day Header */}
                <div className={`h-12 text-center rounded-lg mb-2 p-2 ${isToday ? 'bg-purple-600/20 border border-purple-500/30' : ''}`}>
                  <p className={`text-xs ${isToday ? 'text-purple-400' : 'text-gray-500'}`}>
                    {weekDays[date.getDay()]}
                  </p>
                  <p className={`text-sm font-medium ${isToday ? 'text-white' : 'text-gray-300'}`}>
                    {date.getDate()}
                  </p>
                </div>

                {/* Time Slots */}
                {timeSlots.map((time) => {
                  const schedule = daySchedules.find(s => s.time === time);
                  return (
                    <div 
                      key={time} 
                      className="h-16 border border-gray-800/30 rounded-lg hover:bg-gray-800/20 transition-colors relative overflow-hidden"
                    >
                      {schedule && (
                        <div className={`absolute inset-1 rounded-md p-2 text-xs cursor-pointer ${
                          schedule.status === 'confirmed' ? 'bg-green-500/20 border border-green-500/30' :
                          schedule.status === 'pending' ? 'bg-yellow-500/20 border border-yellow-500/30' :
                          'bg-red-500/20 border border-red-500/30 opacity-50'
                        }`}>
                          <p className="text-white font-medium truncate">{schedule.client}</p>
                          <p className="text-gray-400 truncate">{schedule.service}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Próximos Agendamentos</h3>
        <div className="space-y-3">
          {schedules.filter(s => s.status !== 'cancelled').slice(0, 5).map((schedule) => (
            <div key={schedule.id} className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg border border-gray-800/30 hover:border-purple-500/30 transition-all duration-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">{schedule.client.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-white font-medium">{schedule.client}</p>
                  <p className="text-gray-400 text-sm">{schedule.service}</p>
                  <p className="text-gray-500 text-xs">{schedule.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-white text-sm">{new Date(schedule.date).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })}</p>
                  <p className="text-cyan-400 text-sm font-medium">{schedule.time}</p>
                </div>
                {getStatusBadge(schedule.status)}
                <div className="flex items-center gap-1">
                  <button className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedules;
