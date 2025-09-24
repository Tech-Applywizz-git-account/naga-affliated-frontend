// import { useState, useMemo, useEffect, useRef } from "react";
// import { User, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { useToast } from "@/hooks/use-toast";
// import { formatDistanceToNow } from "date-fns";

// // ============ INTERFACES ============
// interface Payment {
//   id: number;
//   date: Date;
//   userName: string;
//   amount: number;
// }

// interface HeaderProps {
//   userEmail?: string;
//   onLogout?: () => void;
// }

// interface PaymentSummaryProps {
//   totalAmount: number;
//   currentPage: number;
//   onPreviousPage: () => void;
//   onNextPage: () => void;
//   hasNextPage?: boolean;
//   hasPreviousPage?: boolean;
// }

// interface PaymentTableProps {
//   payments: Payment[];
// }

// // ============ SAMPLE DATA GENERATOR ============
// const generateSamplePayments = (): Payment[] => {
//   const names = [
//     "John Smith", "Sarah Johnson", "Michael Brown", "Emily Davis", 
//     "Robert Wilson", "Jessica Garcia", "David Miller", "Lisa Anderson",
//     "Christopher Taylor", "Amanda Martinez", "James Thompson", "Nicole White"
//   ];
  
//   const payments: Payment[] = [];
  
//   for (let i = 1; i <= 50; i++) {
//     const randomDate = new Date();
//     randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30));
//     randomDate.setHours(Math.floor(Math.random() * 24));
//     randomDate.setMinutes(Math.floor(Math.random() * 60));
    
//     payments.push({
//       id: i,
//       date: randomDate,
//       userName: names[Math.floor(Math.random() * names.length)],
//       amount: Math.floor(Math.random() * 500) + 50, // $50 - $550
//     });
//   }
  
//   return payments.sort((a, b) => b.date.getTime() - a.date.getTime());
// };

// // ============ HEADER COMPONENT ============
// function Header({ userEmail = "user@example.com", onLogout }: HeaderProps) {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setIsDropdownOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleLogout = () => {
//     setIsDropdownOpen(false);
//     onLogout?.();
//   };

//   return (
//     <header className="bg-dashboard-header border-b border-border px-6 py-4 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div className="flex items-center space-x-4">
//           <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
//         </div>
        
//         <div className="relative" ref={dropdownRef}>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//             className="flex items-center space-x-2 hover:bg-secondary transition-colors duration-200"
//           >
//             <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
//               <User className="w-4 h-4 text-primary-foreground" />
//             </div>
//           </Button>
          
//           {isDropdownOpen && (
//             <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-dropdown z-50 animate-dropdown-enter">
//               <div className="p-4 border-b border-border">
//                 <p className="text-sm text-muted-foreground">Signed in as</p>
//                 <p className="text-sm font-medium text-foreground truncate">{userEmail}</p>
//               </div>
//               <div className="p-2">
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   onClick={handleLogout}
//                   className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
//                 >
//                   <LogOut className="w-4 h-4 mr-2" />
//                   Logout
//                 </Button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }

// // ============ PAYMENT SUMMARY COMPONENT ============
// function PaymentSummary({
//   totalAmount,
//   currentPage,
//   onPreviousPage,
//   onNextPage,
//   hasNextPage = true,
//   hasPreviousPage = true,
// }: PaymentSummaryProps) {
//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//     }).format(amount);
//   };

//   return (
//     <div className="flex items-center justify-between p-6 bg-card border-b border-border">
//       <div className="flex items-center space-x-2">
//         <span className="text-sm font-medium text-muted-foreground">Total Payments:</span>
//         <span className="text-2xl font-bold text-success">{formatCurrency(totalAmount)}</span>
//       </div>
      
//       <div className="flex items-center space-x-4">
//         <Button
//           variant="outline"
//           size="sm"
//           onClick={onPreviousPage}
//           disabled={!hasPreviousPage}
//           className="flex items-center space-x-2 hover:bg-secondary-hover transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
//         >
//           <ChevronLeft className="w-4 h-4" />
//           <span>Prev</span>
//         </Button>
        
//         <div className="flex items-center space-x-2">
//           <span className="text-sm text-muted-foreground">Page</span>
//           <span className="text-sm font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-md">
//             {currentPage}
//           </span>
//         </div>
        
//         <Button
//           variant="outline"
//           size="sm"
//           onClick={onNextPage}
//           disabled={!hasNextPage}
//           className="flex items-center space-x-2 hover:bg-secondary-hover transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
//         >
//           <span>Next</span>
//           <ChevronRight className="w-4 h-4" />
//         </Button>
//       </div>
//     </div>
//   );
// }

// // ============ PAYMENT TABLE COMPONENT ============
// function PaymentTable({ payments }: PaymentTableProps) {
//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//     }).format(amount);
//   };

//   const formatDateTime = (date: Date) => {
//     return {
//       date: date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric',
//       }),
//       time: date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//       }),
//       relative: formatDistanceToNow(date, { addSuffix: true }),
//     };
//   };

//   if (payments.length === 0) {
//     return (
//       <div className="bg-card rounded-lg border border-border p-8 text-center">
//         <p className="text-muted-foreground">No payments found</p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-card rounded-lg border border-border overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-table-header">
//             <tr className="border-b border-border">
//               <th className="text-left p-4 font-semibold text-sm text-foreground">
//                 Serial Number
//               </th>
//               <th className="text-left p-4 font-semibold text-sm text-foreground">
//                 Date & Time
//               </th>
//               <th className="text-left p-4 font-semibold text-sm text-foreground">
//                 User Name
//               </th>
//               <th className="text-right p-4 font-semibold text-sm text-foreground">
//                 Payment
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {payments.map((payment, index) => {
//               const dateTime = formatDateTime(payment.date);
//               const isEven = index % 2 === 0;
              
//               return (
//                 <tr
//                   key={payment.id}
//                   className={`border-b border-border transition-colors hover:bg-muted/50 ${
//                     isEven ? 'bg-table-row-even' : 'bg-table-row-odd'
//                   }`}
//                 >
//                   <td className="p-4">
//                     <span className="text-sm font-mono text-muted-foreground">
//                       #{payment.id.toString().padStart(4, '0')}
//                     </span>
//                   </td>
//                   <td className="p-4">
//                     <div className="flex flex-col">
//                       <span className="text-sm font-medium text-foreground">
//                         {dateTime.date}
//                       </span>
//                       <span className="text-xs text-muted-foreground">
//                         {dateTime.time}
//                       </span>
//                       <span className="text-xs text-muted-foreground mt-1 hidden sm:block">
//                         {dateTime.relative}
//                       </span>
//                     </div>
//                   </td>
//                   <td className="p-4">
//                     <div className="flex items-center space-x-3">
//                       <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
//                         <span className="text-xs font-semibold text-primary">
//                           {payment.userName.charAt(0).toUpperCase()}
//                         </span>
//                       </div>
//                       <span className="text-sm font-medium text-foreground">
//                         {payment.userName}
//                       </span>
//                     </div>
//                   </td>
//                   <td className="p-4 text-right">
//                     <span className="text-sm font-semibold text-success">
//                       {formatCurrency(payment.amount)}
//                     </span>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// // ============ MAIN DASHBOARD COMPONENT ============
// const ITEMS_PER_PAGE = 10;

// export function Dashboard() {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [payments] = useState(generateSamplePayments());
//   const { toast } = useToast();

//   const totalAmount = useMemo(() => {
//     return payments.reduce((sum, payment) => sum + payment.amount, 0);
//   }, [payments]);

//   const paginatedPayments = useMemo(() => {
//     const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
//     const endIndex = startIndex + ITEMS_PER_PAGE;
//     return payments.slice(startIndex, endIndex);
//   }, [payments, currentPage]);

//   const totalPages = Math.ceil(payments.length / ITEMS_PER_PAGE);

//   const handlePreviousPage = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNextPage = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleLogout = () => {
//     toast({
//       title: "Logout Successful",
//       description: "You have been logged out successfully.",
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-subtle">
//       <Header onLogout={handleLogout} />
      
//       <main className="container mx-auto p-6 space-y-6">
//         <PaymentSummary
//           totalAmount={totalAmount}
//           currentPage={currentPage}
//           onPreviousPage={handlePreviousPage}
//           onNextPage={handleNextPage}
//           hasNextPage={currentPage < totalPages}
//           hasPreviousPage={currentPage > 1}
//         />
        
//         <PaymentTable payments={paginatedPayments} />
//       </main>
//     </div>
//   );
// }

// export default Dashboard;

import { useState, useMemo, useEffect, useRef } from "react";
import { User, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

// ============ INTERFACES ============
interface Payment {
  id: number;
  date: Date;
  userName: string;
  amount: number;
}

interface HeaderProps {
  userEmail?: string;
  onLogout?: () => void;
}

interface PaymentSummaryProps {
  totalAmount: number;
  currentPage: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
}

interface PaymentTableProps {
  payments: Payment[];
}

// ============ SAMPLE DATA GENERATOR ============
const generateSamplePayments = (): Payment[] => {
  const names = [
    "John Smith", "Sarah Johnson", "Michael Brown", "Emily Davis", 
    "Robert Wilson", "Jessica Garcia", "David Miller", "Lisa Anderson",
    "Christopher Taylor", "Amanda Martinez", "James Thompson", "Nicole White"
  ];
  
  const payments: Payment[] = [];
  
  for (let i = 1; i <= 50; i++) {
    const randomDate = new Date();
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30));
    randomDate.setHours(Math.floor(Math.random() * 24));
    randomDate.setMinutes(Math.floor(Math.random() * 60));
    
    payments.push({
      id: i,
      date: randomDate,
      userName: names[Math.floor(Math.random() * names.length)],
      amount: Math.floor(Math.random() * 500) + 50, // $50 - $550
    });
  }
  
  return payments.sort((a, b) => b.date.getTime() - a.date.getTime());
};

// ============ HEADER COMPONENT ============
function Header({ userEmail = "user@example.com", onLogout }: HeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setIsDropdownOpen(false);
    onLogout?.();
  };

  return (
    <header className="bg-dashboard-header border-b border-border px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        </div>
        
        <div className="relative" ref={dropdownRef}>
          <Button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center space-x-2 hover:bg-secondary transition-colors duration-200 p-2 rounded-md"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
          </Button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-dropdown z-50">
              <div className="p-4 border-b border-border">
                <p className="text-sm text-muted-foreground">Signed in as</p>
                <p className="text-sm font-medium text-foreground truncate">{userEmail}</p>
              </div>
              <div className="p-2">
                <Button
                  onClick={handleLogout}
                  className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 p-2"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// ============ PAYMENT SUMMARY COMPONENT ============
function PaymentSummary({
  totalAmount,
  currentPage,
  onPreviousPage,
  onNextPage,
  hasNextPage = true,
  hasPreviousPage = true,
}: PaymentSummaryProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="flex items-center justify-between p-6 bg-card border-b border-border">
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium text-muted-foreground">Total Payments:</span>
        <span className="text-2xl font-bold text-success">{formatCurrency(totalAmount)}</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button
          onClick={onPreviousPage}
          disabled={!hasPreviousPage}
          className="flex items-center space-x-2 hover:bg-secondary-hover transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 border border-border p-2 rounded-md"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev</span>
        </Button>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Page</span>
          <span className="text-sm font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-md">
            {currentPage}
          </span>
        </div>
        
        <Button
          onClick={onNextPage}
          disabled={!hasNextPage}
          className="flex items-center space-x-2 hover:bg-secondary-hover transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 border border-border p-2 rounded-md"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

// ============ PAYMENT TABLE COMPONENT ============
function PaymentTable({ payments }: PaymentTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDateTime = (date: Date) => {
    return {
      date: date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      relative: formatDistanceToNow(date, { addSuffix: true }),
    };
  };

  if (payments.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-8 text-center">
        <p className="text-muted-foreground">No payments found</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-table-header">
            <tr className="border-b border-border">
              <th className="text-left p-4 font-semibold text-sm text-foreground">
                Serial Number
              </th>
              <th className="text-left p-4 font-semibold text-sm text-foreground">
                Date & Time
              </th>
              <th className="text-left p-4 font-semibold text-sm text-foreground">
                User Name
              </th>
              <th className="text-right p-4 font-semibold text-sm text-foreground">
                Payment
              </th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => {
              const dateTime = formatDateTime(payment.date);
              const isEven = index % 2 === 0;
              
              return (
                <tr
                  key={payment.id}
                  className={`border-b border-border transition-colors hover:bg-muted/50 ${
                    isEven ? 'bg-table-row-even' : 'bg-table-row-odd'
                  }`}
                >
                  <td className="p-4">
                    <span className="text-sm font-mono text-muted-foreground">
                      #{payment.id.toString().padStart(4, '0')}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {dateTime.date}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {dateTime.time}
                      </span>
                      <span className="text-xs text-muted-foreground mt-1 hidden sm:block">
                        {dateTime.relative}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-semibold text-primary">
                          {payment.userName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {payment.userName}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <span className="text-sm font-semibold text-success">
                      {formatCurrency(payment.amount)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============ MAIN DASHBOARD COMPONENT ============
const ITEMS_PER_PAGE = 10;

export function Dashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const [payments] = useState(generateSamplePayments());
  const { toast } = useToast();

  const totalAmount = useMemo(() => {
    return payments.reduce((sum, payment) => sum + payment.amount, 0);
  }, [payments]);

  const paginatedPayments = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return payments.slice(startIndex, endIndex);
  }, [payments, currentPage]);

  const totalPages = Math.ceil(payments.length / ITEMS_PER_PAGE);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleLogout = () => {
    toast({
      title: "Logout Successful",
      description: "You have been logged out successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header onLogout={handleLogout} />
      
      <main className="container mx-auto p-6 space-y-6">
        <PaymentSummary
          totalAmount={totalAmount}
          currentPage={currentPage}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
          hasNextPage={currentPage < totalPages}
          hasPreviousPage={currentPage > 1}
        />
        
        <PaymentTable payments={paginatedPayments} />
      </main>
    </div>
  );
}

export default Dashboard;