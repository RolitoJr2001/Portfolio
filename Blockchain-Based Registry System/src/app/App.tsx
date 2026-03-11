import { useState, useEffect } from 'react';
import { Login } from '@/app/components/Login';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { AdminDashboard } from '@/app/components/AdminDashboard';
import { AdminEnumerators } from '@/app/components/AdminEnumerators';
import { AdminEnumeratorForm } from '@/app/components/AdminEnumeratorForm';
import { LGUDashboard } from '@/app/components/LGUDashboard';
import { LGUEnumerators } from '@/app/components/LGUEnumerators';
import { EnumeratorProfile } from '@/app/components/EnumeratorProfile';
import { BlockchainLedger } from '@/app/components/BlockchainLedger';
import { ReportGenerator } from '@/app/components/ReportGenerator';
import { EditLockDialog, EditLockManager } from '@/app/components/EditLockManager';
import {
  users,
  Enumerator,
  BlockchainTransaction
} from '@/app/data/mockData';
import { toast, Toaster } from 'sonner';
import { api } from '@/app/services/api';

type UserRole = 'Admin' | 'LGU' | null;
type Page = 'dashboard' | 'enumerators' | 'activity' | 'available' | 'form' | 'profile' | 'report';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState('');
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  const [enumerators, setEnumerators] = useState<Enumerator[]>([]);
  const [transactions, setTransactions] = useState<BlockchainTransaction[]>([]);

  const [selectedEnumerator, setSelectedEnumerator] = useState<Enumerator | undefined>();
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  
  // Edit lock state
  const [editLockDialog, setEditLockDialog] = useState({
    isOpen: false,
    enumeratorName: '',
    editedBy: ''
  });
  const [pendingEdit, setPendingEdit] = useState<Enumerator | undefined>();

  // Initialize database and load data on mount
  useEffect(() => {
    const initialize = async () => {
      try {
        setInitializing(true);
        
        // Initialize database with sample data if needed
        const initResult = await api.initializeDatabase();
        if (!initResult.skipped) {
          console.log('Database initialized:', initResult.message);
        }
        
        // Load initial data
        await loadData();
      } catch (error) {
        console.error('Error initializing app:', error);
        toast.error('Failed to initialize database');
      } finally {
        setInitializing(false);
      }
    };

    initialize();
    
    // Set up polling for real-time updates every 5 seconds
    const pollInterval = setInterval(() => {
      loadData();
    }, 5000);
    
    return () => clearInterval(pollInterval);
  }, []);

  const loadData = async () => {
    try {
      const [enumeratorData, transactionData] = await Promise.all([
        api.getEnumerators(),
        api.getTransactions()
      ]);
      
      setEnumerators(enumeratorData);
      // Convert timestamp strings to Date objects
      setTransactions(transactionData.map(tx => ({
        ...tx,
        timestamp: new Date(tx.timestamp)
      })));
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data from database');
    }
  };

  const handleLogin = (username: string, password: string) => {
    // Check all user accounts
    const userAccount = Object.values(users).find(
      user => user.username === username && user.password === password
    );
    
    if (userAccount) {
      setUserRole(userAccount.role);
      setUserName(userAccount.fullName);
      setLoginError('');
      toast.success(`Welcome, ${userAccount.fullName}!`);
    } else {
      setLoginError('Invalid username or password');
      toast.error('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = () => {
    // Clear all locks for this user on logout
    EditLockManager.clearAllLocks();
    setUserRole(null);
    setUserName('');
    setCurrentPage('dashboard');
    setSelectedEnumerator(undefined);
    toast.info('You have been logged out');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    setSelectedEnumerator(undefined);
  };
  
  const handleGenerateReport = () => {
    setCurrentPage('report');
  };

  const handleAddEnumerator = () => {
    setFormMode('add');
    setSelectedEnumerator(undefined);
    setCurrentPage('form');
  };

  const handleEditEnumerator = (enumerator: Enumerator) => {
    // Check if enumerator is being edited
    const lockInfo = EditLockManager.getLockInfo(enumerator.id);
    
    if (lockInfo.isLocked && lockInfo.userName !== userName) {
      // Log edit attempt in blockchain
      logEditAttempt(enumerator, lockInfo.userName || 'Unknown User');
      
      // Show lock dialog
      setEditLockDialog({
        isOpen: true,
        enumeratorName: `${enumerator.firstName} ${enumerator.lastName}`,
        editedBy: lockInfo.userName || 'Unknown User'
      });
      setPendingEdit(enumerator);
    } else {
      // Acquire lock and proceed
      EditLockManager.acquireLock(enumerator.id, userName);
      setFormMode('edit');
      setSelectedEnumerator(enumerator);
      setCurrentPage('form');
    }
  };
  
  const logEditAttempt = async (enumerator: Enumerator, lockedBy: string) => {
    try {
      await api.logEditAttempt(enumerator.id, userName, lockedBy);
      await loadData(); // Reload to get the new transaction
    } catch (error) {
      console.error('Error logging edit attempt:', error);
    }
  };
  
  const handleEditLockConfirm = () => {
    if (pendingEdit) {
      // Force acquire lock and proceed
      EditLockManager.forceReleaseLock(pendingEdit.id);
      EditLockManager.acquireLock(pendingEdit.id, userName);
      setFormMode('edit');
      setSelectedEnumerator(pendingEdit);
      setCurrentPage('form');
    }
    setEditLockDialog({ isOpen: false, enumeratorName: '', editedBy: '' });
    setPendingEdit(undefined);
  };
  
  const handleEditLockCancel = () => {
    setEditLockDialog({ isOpen: false, enumeratorName: '', editedBy: '' });
    setPendingEdit(undefined);
  };

  const handleViewEnumerator = (enumerator: Enumerator) => {
    setSelectedEnumerator(enumerator);
    setCurrentPage('profile');
  };

  const handleSaveEnumerator = async (data: Partial<Enumerator>) => {
    setLoading(true);
    try {
      if (formMode === 'add') {
        const newEnumerator: Enumerator = {
          id: `enum-${Date.now()}-${Math.random().toString(36).substring(7)}`,
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          middleName: data.middleName || '',
          email: data.email || '',
          phone: data.phone || '',
          philSysNumber: data.philSysNumber,
          courseGraduated: data.courseGraduated,
          schoolGraduated: data.schoolGraduated || '',
          experience: data.experience || '',
          municipality: data.municipality,
          barangay: data.barangay,
          address: data.address || '',
          status: data.status || 'Available',
          skills: data.skills || [],
          documentLinks: data.documentLinks || [],
          assignedSurveys: data.assignedSurveys || []
        };

        const result = await api.createEnumerator(newEnumerator, userName);
        
        await loadData(); // Reload data from database
        
        toast.success('Enumerator added successfully!', {
          description: 'Transaction recorded on blockchain'
        });
      } else if (formMode === 'edit' && selectedEnumerator) {
        await api.updateEnumerator(selectedEnumerator.id, data, userName);
        
        // Release edit lock
        EditLockManager.releaseLock(selectedEnumerator.id, userName);
        
        await loadData(); // Reload data from database
        
        toast.success('Enumerator updated successfully!', {
          description: 'Changes recorded on blockchain'
        });
      }

      setCurrentPage('enumerators');
      setSelectedEnumerator(undefined);
    } catch (error) {
      console.error('Error saving enumerator:', error);
      toast.error('Failed to save enumerator', {
        description: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRecommendEnumerator = async (enumerator: Enumerator) => {
    setLoading(true);
    try {
      await api.recommendEnumerator(enumerator.id, userName);
      
      await loadData(); // Reload data from database
      
      toast.success('Enumerator recommended!', {
        description: 'Recommendation recorded on blockchain'
      });
    } catch (error) {
      console.error('Error recommending enumerator:', error);
      toast.error('Failed to recommend enumerator', {
        description: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEnumerator = async (id: string) => {
    setLoading(true);
    try {
      await api.deleteEnumerator(id, userName);
      
      await loadData(); // Reload data from database
      
      toast.success('Enumerator deleted successfully!', {
        description: 'Deletion recorded on blockchain'
      });
    } catch (error) {
      console.error('Error deleting enumerator:', error);
      toast.error('Failed to delete enumerator', {
        description: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  if (!userRole) {
    return (
      <>
        {initializing ? (
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-gray-50 to-blue-100">
            <div className="text-center">
              <div className="inline-block w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600">Initializing database...</p>
            </div>
          </div>
        ) : (
          <Login onLogin={handleLogin} error={loginError} />
        )}
        <Toaster position="top-right" />
      </>
    );
  }

  const renderContent = () => {
    if (userRole === 'Admin') {
      switch (currentPage) {
        case 'dashboard':
          return (
            <AdminDashboard 
              enumerators={enumerators} 
              transactions={transactions}
              onAddEnumerator={handleAddEnumerator}
              onGenerateReport={handleGenerateReport}
              onViewEnumerators={() => handleNavigate('enumerators')}
              onViewActivity={() => handleNavigate('activity')}
            />
          );
        case 'enumerators':
          return (
            <AdminEnumerators
              enumerators={enumerators}
              onAdd={handleAddEnumerator}
              onEdit={handleEditEnumerator}
              onView={handleViewEnumerator}
              onDelete={handleDeleteEnumerator}
              loading={loading}
            />
          );
        case 'form':
          return (
            <AdminEnumeratorForm
              enumerator={selectedEnumerator}
              onSave={handleSaveEnumerator}
              onCancel={() => {
                // Release lock on cancel
                if (selectedEnumerator) {
                  EditLockManager.releaseLock(selectedEnumerator.id, userName);
                }
                setCurrentPage('enumerators');
              }}
              loading={loading}
            />
          );
        case 'profile':
          return selectedEnumerator ? (
            <EnumeratorProfile
              enumerator={selectedEnumerator}
              onBack={() => setCurrentPage('enumerators')}
              userRole="Admin"
            />
          ) : null;
        case 'activity':
          return <BlockchainLedger transactions={transactions} />;
        case 'report':
          return (
            <ReportGenerator 
              enumerators={enumerators}
              onClose={() => setCurrentPage('dashboard')}
            />
          );
        default:
          return (
            <AdminDashboard 
              enumerators={enumerators} 
              transactions={transactions}
              onAddEnumerator={handleAddEnumerator}
              onGenerateReport={handleGenerateReport}
              onViewEnumerators={() => handleNavigate('enumerators')}
              onViewActivity={() => handleNavigate('activity')}
            />
          );
      }
    } else {
      // LGU
      switch (currentPage) {
        case 'dashboard':
          return (
            <LGUDashboard 
              enumerators={enumerators} 
              transactions={transactions}
              onGenerateReport={handleGenerateReport}
              onViewEnumerators={() => handleNavigate('available')}
              onViewActivity={() => handleNavigate('activity')}
            />
          );
        case 'available':
          return <LGUEnumerators enumerators={enumerators} onView={handleViewEnumerator} />;
        case 'profile':
          return selectedEnumerator ? (
            <EnumeratorProfile
              enumerator={selectedEnumerator}
              onBack={() => setCurrentPage('available')}
              onRecommend={handleRecommendEnumerator}
              userRole="LGU"
              loading={loading}
            />
          ) : null;
        case 'activity':
          return (
            <BlockchainLedger
              transactions={transactions}
              title="Blockchain Transaction Ledger"
              description="View all recorded transactions in the registry system"
            />
          );
        case 'report':
          return (
            <ReportGenerator 
              enumerators={enumerators}
              onClose={() => setCurrentPage('dashboard')}
            />
          );
        default:
          return (
            <LGUDashboard 
              enumerators={enumerators} 
              transactions={transactions}
              onGenerateReport={handleGenerateReport}
              onViewEnumerators={() => handleNavigate('available')}
              onViewActivity={() => handleNavigate('activity')}
            />
          );
      }
    }
  };

  return (
    <>
      <DashboardLayout
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        userRole={userRole}
        userName={userName}
      >
        {renderContent()}
      </DashboardLayout>
      <EditLockDialog
        isOpen={editLockDialog.isOpen}
        enumeratorName={editLockDialog.enumeratorName}
        editedBy={editLockDialog.editedBy}
        onConfirm={handleEditLockConfirm}
        onCancel={handleEditLockCancel}
      />
      <Toaster position="top-right" />
    </>
  );
}
