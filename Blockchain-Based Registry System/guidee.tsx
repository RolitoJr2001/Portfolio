FIGMA

-* When adding another admin, if one admin attempts to edit a record that the other admin is already modifying, 
  the system prevents the action and logs that an edit attempt was made on the enumerator’s information and records on “Recent Blockchain Activity”.

- Fix all the error that need to connect and have function each other. Make it all clear first.

- Also in Quick action in Admin portal and LGU portal. the add new Enumerator, generate report, and View Full ledger.
  i want you to make it clickable and function. for LGU portal Browse Available Enumerator and View Blockchain ledger make it functionable.

- Also make real time update if I recommend the enumerator it will real time update in Admin portal,
  also make it all real time if i delete enumerator it will delete also in LGU portal also delete in database.

- 1. Select Municipality
– Dropdown label: “Select Municipality”
– Options should include municipalities of Capiz only (e.g., Roxas City, Panay, Panitan, etc.)
– This field is required.

2. Select Barangay
– Dropdown label: “Select Barangay”
– Initially disabled until a municipality is selected
– Once a municipality is selected, dynamically display only the barangays that belong to the selected municipality
– This field is required.


-// LOGO
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4 overflow-hidden">
            <Image
              src="C:\Users\User\Documents\psa logo2.png"  
              alt="ENUMetrics Logo"
              width={40}
              height={40}
              className="object-contain"
            />
          </div>


- filter location sa LGU portal

# Account Management Guide

## How to Add Admin and LGU Accounts

The ENUMetrics system currently uses hardcoded credentials for demo purposes. All user accounts are defined in `/src/app/data/mockData.ts`.

### Current Accounts

**Admin Account:**
- Username: `admin`
- Password: `admin123`
- Full Name: System Administrator

**LGU Account:**
- Username: `lgu`
- Password: `lgu123`
- Full Name: Capiz, LGU

### Adding New Accounts

To add new user accounts, edit `/src/app/data/mockData.ts`:

```typescript
export const users = {
  admin: {
    username: 'admin',
    password: 'admin123',
    role: 'Admin' as const,
    fullName: 'System Administrator'
  },
  lgu: {
    username: 'lgu',
    password: 'lgu123',
    role: 'LGU' as const,
    fullName: 'Capiz, LGU'
  },
  // Add new accounts here:
  newAdmin: {
    username: 'newadmin',
    password: 'newpassword123',
    role: 'Admin' as const,
    fullName: 'New Administrator Name'
  },
  newLGU: {
    username: 'newlgu',
    password: 'newlgupass123',
    role: 'LGU' as const,
    fullName: 'New LGU Name'
  }
};
```

Then update the login logic in `/src/app/App.tsx` to handle the new accounts:

```typescript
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
```

### Future Enhancement: Database-Based Authentication

For production use, you should implement proper authentication with:

1. **Supabase Authentication** - Use Supabase's built-in auth system
2. **Password Hashing** - Never store plain-text passwords
3. **Role-Based Access Control (RBAC)** - Store user roles in a database table
4. **Session Management** - Implement secure session tokens
5. **Multi-Factor Authentication** - Add an extra layer of security

## Features Implemented

✅ Edit locking mechanism with blockchain logging
✅ Real-time data synchronization (5-second polling)
✅ Enhanced filters (municipality, barangay, survey assignment)
✅ Infinite scrolling announcement bar
✅ All new fields displayed in EnumeratorProfile
✅ Fixed form scrolling issues
✅ Loading animations for button actions

## System Information

- **Admin Portal**: Full CRUD operations on enumerators
- **LGU Portal**: View and recommend enumerators
- **Blockchain Ledger**: All actions are logged immutably
- **Real-time Updates**: Data refreshes every 5 seconds across all portals


"Recent Blockchain Activity
Latest transactions recorded on the blockchain"
Also reflect this also in LGU portal "LGUDashboard.tsx".
Also, each portal in "Recent Blockchain Activity" the user role also include the Name of Admin or LGU who signed in, 
  in the portal  so that user will easly understand the Recent Blockchain Activity

