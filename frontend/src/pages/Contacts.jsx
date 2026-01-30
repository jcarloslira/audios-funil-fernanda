import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Phone, 
  MessageSquare, 
  MoreHorizontal,
  Mail,
  Filter,
  Download,
  Upload,
  Trash2,
  Edit2,
  User
} from 'lucide-react';
import { mockContacts } from '../data/mock';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

const Contacts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContacts, setSelectedContacts] = useState([]);

  const contacts = [
    { id: '1', name: 'Pedro Gomes', phone: '+55 81 99999-0001', email: 'pedro@email.com', status: 'active', tags: ['Cliente', 'VIP'], lastContact: '2 min' },
    { id: '2', name: 'Maria Santos', phone: '+55 81 99999-0002', email: 'maria@email.com', status: 'active', tags: ['Lead'], lastContact: '15 min' },
    { id: '3', name: 'Carlos Lima', phone: '+55 81 99999-0003', email: 'carlos@email.com', status: 'inactive', tags: ['Cliente'], lastContact: '1h' },
    { id: '4', name: 'Ana Paula', phone: '+55 81 99999-0004', email: 'ana@email.com', status: 'active', tags: ['Lead', 'Interessado'], lastContact: '3h' },
    { id: '5', name: 'Fernanda Alves', phone: '+55 81 99999-0005', email: 'fernanda@email.com', status: 'active', tags: ['Cliente'], lastContact: '1d' },
    { id: '6', name: 'Lucas Pereira', phone: '+55 81 99999-0006', email: 'lucas@email.com', status: 'inactive', tags: ['Lead'], lastContact: '2d' },
  ];

  const toggleSelectContact = (id) => {
    setSelectedContacts(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    setSelectedContacts(prev => 
      prev.length === contacts.length ? [] : contacts.map(c => c.id)
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Contatos</h1>
          <p className="text-gray-400 text-sm">Gerencie todos os seus contatos e leads</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
            <Upload className="w-4 h-4 mr-2" />
            Importar
          </Button>
          <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Novo Contato
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Total de Contatos</p>
          <p className="text-2xl font-bold text-white">{contacts.length}</p>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Ativos</p>
          <p className="text-2xl font-bold text-green-400">{contacts.filter(c => c.status === 'active').length}</p>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Inativos</p>
          <p className="text-2xl font-bold text-gray-400">{contacts.filter(c => c.status === 'inactive').length}</p>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Tags</p>
          <p className="text-2xl font-bold text-purple-400">4</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input 
            placeholder="Buscar contatos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-[#12121a] border-gray-800 text-white placeholder:text-gray-500"
          />
        </div>
        <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
          <Filter className="w-4 h-4 mr-2" />
          Filtros
        </Button>
        {selectedContacts.length > 0 && (
          <Button variant="destructive" className="bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30">
            <Trash2 className="w-4 h-4 mr-2" />
            Excluir ({selectedContacts.length})
          </Button>
        )}
      </div>

      {/* Contacts Table */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800/50 hover:bg-transparent">
              <TableHead className="text-gray-400 w-12">
                <input 
                  type="checkbox"
                  checked={selectedContacts.length === contacts.length}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-gray-600 bg-transparent"
                />
              </TableHead>
              <TableHead className="text-gray-400">Nome</TableHead>
              <TableHead className="text-gray-400">Telefone</TableHead>
              <TableHead className="text-gray-400">Email</TableHead>
              <TableHead className="text-gray-400">Status</TableHead>
              <TableHead className="text-gray-400">Tags</TableHead>
              <TableHead className="text-gray-400">Último Contato</TableHead>
              <TableHead className="text-gray-400 text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts.map((contact) => (
              <TableRow key={contact.id} className="border-gray-800/50 hover:bg-gray-800/20">
                <TableCell>
                  <input 
                    type="checkbox"
                    checked={selectedContacts.includes(contact.id)}
                    onChange={() => toggleSelectContact(contact.id)}
                    className="w-4 h-4 rounded border-gray-600 bg-transparent"
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">{contact.name.charAt(0)}</span>
                    </div>
                    <span className="text-white font-medium">{contact.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-300">{contact.phone}</TableCell>
                <TableCell className="text-gray-300">{contact.email}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    contact.status === 'active' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {contact.status === 'active' ? 'Ativo' : 'Inativo'}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {contact.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-gray-400">{contact.lastContact}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition-colors">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Contacts;
