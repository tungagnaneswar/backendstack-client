// ============================================================================
// Enums
// ============================================================================

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum PaymentMethod {
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  UPI = 'upi',
  NET_BANKING = 'net_banking',
  WALLET = 'wallet',
}

export enum NotificationType {
  ENROLLMENT = 'enrollment',
  COURSE_UPDATE = 'course_update',
  PAYMENT = 'payment',
  CERTIFICATE = 'certificate',
  MESSAGE = 'message',
  ANNOUNCEMENT = 'announcement',
}

// ============================================================================
// Auth Types
// ============================================================================

export type User = {
  id: string;
  name?: string;
  email: string;
  phoneNumber?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateUserInput = {
  name?: string;
  email: string;
  password: string;
};

export type AuthToken = {
  token: string;
  expiresAt: Date;
};

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};


export type LoginResponse = ApiResponse<{
  user: User;
  authToken: AuthToken;
}>;

// ============================================================================
// Course & Learning Types
// ============================================================================

export type Course = {
  id: string;
  title: string;
  description: string;
  level: string;
  slug: string;
};

export type Lesson = {
  id: string;
  courseId: string;
  title: string;
  content: string;
  topics: Topic[];
  createdAt: Date;
  updatedAt: Date;
};

export type Topic = {
  id: string;
  lessonId: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Question = {
  id: string;
  quizId: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  createdAt: Date;
  updatedAt: Date;
};

export type Quiz = {
  id: string;
  courseId: string;
  title: string;
  questions: Question[];
  createdAt: Date;
  updatedAt: Date;
};

// ============================================================================
// Enrollment & Progress Types
// ============================================================================

export type Enrollment = {
  id: string;
  userId: string;
  courseId: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Progress = {
  id: string;
  userId: string;
  courseId: string;
  completedLessons: string[]; // Array of lesson IDs
  quizScores: Record<string, number>; // Map of quiz ID to score
  createdAt: Date;
  updatedAt: Date;
};

// ============================================================================
// Payment Types
// ============================================================================

export type Payment = {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
};

// ============================================================================
// Review & Certificate Types
// ============================================================================

export type Review = {
  id: string;
  userId: string;
  courseId: string;
  rating: number; // 1 to 5
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Certificate = {
  id: string;
  userId: string;
  courseId: string;
  certificateUrl: string;
  createdAt: Date;
  updatedAt: Date;
};

// ============================================================================
// Communication Types
// ============================================================================

export type Announcement = {
  id: string;
  courseId: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Discussion = {
  id: string;
  courseId: string;
  userId: string;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Notification = {
  id: string;
  userId: string;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
};

// ============================================================================
// Admin Types
// ============================================================================

export type Admin = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateAdminInput = {
  name: string;
  email: string;
  password: string;
};



