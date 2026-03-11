import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/app/components/ui/alert-dialog';
import { AlertCircle } from 'lucide-react';

interface EditLockDialogProps {
  isOpen: boolean;
  enumeratorName: string;
  editedBy: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function EditLockDialog({ 
  isOpen, 
  enumeratorName, 
  editedBy, 
  onConfirm, 
  onCancel 
}: EditLockDialogProps) {
  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-yellow-100 rounded-full">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="flex-1">
              <AlertDialogTitle>Enumerator Currently Being Edited</AlertDialogTitle>
              <AlertDialogDescription className="mt-2">
                <strong>{enumeratorName}</strong> is currently being edited by{' '}
                <strong>{editedBy}</strong>.
                <br />
                <br />
                Editing this record simultaneously may cause conflicts. Do you want to proceed anyway?
                <br />
                <br />
                <span className="text-yellow-600 font-medium">
                  ⚠️ Your changes may override their work.
                </span>
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
          <AlertDialogAction 
            onClick={onConfirm}
            className="bg-yellow-600 hover:bg-yellow-700"
          >
            Proceed Anyway
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// Helper functions for managing edit locks
export class EditLockManager {
  private static locks = new Map<string, { userName: string; timestamp: number }>();
  private static lockTimeout = 15 * 60 * 1000; // 15 minutes

  static acquireLock(enumeratorId: string, userName: string): boolean {
    const existingLock = this.locks.get(enumeratorId);
    
    // Check if lock exists and is still valid
    if (existingLock) {
      const now = Date.now();
      if (now - existingLock.timestamp < this.lockTimeout) {
        // Lock is still valid and held by someone else
        if (existingLock.userName !== userName) {
          return false;
        }
      }
    }

    // Acquire or refresh lock
    this.locks.set(enumeratorId, { userName, timestamp: Date.now() });
    return true;
  }

  static releaseLock(enumeratorId: string, userName: string): void {
    const existingLock = this.locks.get(enumeratorId);
    if (existingLock && existingLock.userName === userName) {
      this.locks.delete(enumeratorId);
    }
  }

  static getLockInfo(enumeratorId: string): { isLocked: boolean; userName?: string } {
    const lock = this.locks.get(enumeratorId);
    
    if (!lock) {
      return { isLocked: false };
    }

    const now = Date.now();
    if (now - lock.timestamp >= this.lockTimeout) {
      // Lock expired
      this.locks.delete(enumeratorId);
      return { isLocked: false };
    }

    return { isLocked: true, userName: lock.userName };
  }

  static forceReleaseLock(enumeratorId: string): void {
    this.locks.delete(enumeratorId);
  }

  static clearAllLocks(): void {
    this.locks.clear();
  }
}
