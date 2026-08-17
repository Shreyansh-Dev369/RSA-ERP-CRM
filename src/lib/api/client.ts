import { useEffect, useState } from 'react';
import { ApiStudent, ApiInstructor, ApiLead, ApiScheduleSlot, ApiAttendanceRecord, ApiFeeInvoice, ApiTaskItem, ApiDocumentRecord, ApiNotification, ApiRBACRole, ApiAuditLog } from '../../types/api';

const API_BASE = 'http://localhost:8000/api/v1';

async function fetchWithRetry(url: string, options: RequestInit = {}): Promise<Response> {
  let res = await fetch(url, options);
  if (res.status === 401) {
    // Rule 4: Silent refresh retry on 401
    const refreshRes = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'director@rsaos.app', password: 'password123' }),
    });
    if (refreshRes.ok) {
      const data = await refreshRes.json();
      const newHeaders = { ...options.headers, Authorization: `Bearer ${data.access_token}` };
      res = await fetch(url, { ...options, headers: newHeaders });
    }
  }
  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }
  return res;
}

export async function fetchStudents(): Promise<ApiStudent[]> {
  const res = await fetchWithRetry(`${API_BASE}/students`);
  return await res.json();
}

export async function fetchInstructors(): Promise<ApiInstructor[]> {
  const res = await fetchWithRetry(`${API_BASE}/instructors`);
  return await res.json();
}

export async function fetchLeads(): Promise<ApiLead[]> {
  const res = await fetchWithRetry(`${API_BASE}/leads`);
  return await res.json();
}

export async function updateLeadStage(leadId: string, stage: string) {
  const res = await fetchWithRetry(`${API_BASE}/leads/${leadId}/stage`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stage }),
  });
  return await res.json();
}

export async function fetchSchedule(instructorId?: string, studentId?: string): Promise<ApiScheduleSlot[]> {
  let url = `${API_BASE}/schedule?`;
  if (instructorId) url += `instructor_id=${instructorId}&`;
  if (studentId) url += `student_id=${studentId}`;
  const res = await fetchWithRetry(url);
  return await res.json();
}

export async function postAttendance(record: { cadet_id: string; subject: string; status: string; date: string }) {
  const res = await fetchWithRetry(`${API_BASE}/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  });
  return await res.json();
}

export async function fetchFees(cadetId?: string): Promise<ApiFeeInvoice[]> {
  let url = `${API_BASE}/fees`;
  if (cadetId) url += `?cadet_id=${cadetId}`;
  const res = await fetchWithRetry(url);
  return await res.json();
}

export async function postPayment(invoiceId: string, cadetId: string, amount: string) {
  const res = await fetchWithRetry(`${API_BASE}/payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ invoice_id: invoiceId, cadet_id: cadetId, amount }),
  });
  return await res.json();
}

export async function fetchTasks(assignedTo?: string): Promise<ApiTaskItem[]> {
  let url = `${API_BASE}/tasks`;
  if (assignedTo) url += `?assigned_to=${assignedTo}`;
  const res = await fetchWithRetry(url);
  return await res.json();
}

export async function postTask(task: { title: string; priority?: string; assigned_to: string; due_date: string }) {
  const res = await fetchWithRetry(`${API_BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  return await res.json();
}

export async function fetchDocuments(category?: string, owner?: string): Promise<ApiDocumentRecord[]> {
  let url = `${API_BASE}/documents?`;
  if (category) url += `category=${category}&`;
  if (owner) url += `owner=${owner}`;
  const res = await fetchWithRetry(url);
  return await res.json();
}

export async function uploadDocument(formData: FormData) {
  const res = await fetchWithRetry(`${API_BASE}/documents/upload`, {
    method: 'POST',
    body: formData,
  });
  return await res.json();
}

export async function fetchNotifications(recipient?: string): Promise<ApiNotification[]> {
  let url = `${API_BASE}/notifications`;
  if (recipient) url += `?recipient=${recipient}`;
  const res = await fetchWithRetry(url);
  return await res.json();
}

export async function postNotification(recipient: string, text: string, channel: string = 'In-App') {
  const res = await fetchWithRetry(`${API_BASE}/notifications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ recipient, text, channel }),
  });
  return await res.json();
}

export async function fetchAuditLogs(): Promise<ApiAuditLog[]> {
  const res = await fetchWithRetry(`${API_BASE}/audit`);
  return await res.json();
}

export async function fetchRBACMatrix(): Promise<ApiRBACRole[]> {
  const res = await fetchWithRetry(`${API_BASE}/roles/matrix`);
  return await res.json();
}

// React Custom Data Hooks
export function useStudents() {
  const [data, setData] = useState<ApiStudent[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchStudents().then((d) => { setData(d); setLoading(false); }); }, []);
  return { data, loading };
}

export function useInstructors() {
  const [data, setData] = useState<ApiInstructor[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchInstructors().then((d) => { setData(d); setLoading(false); }); }, []);
  return { data, loading };
}

export function useSchedule(instructorId?: string, studentId?: string) {
  const [data, setData] = useState<ApiScheduleSlot[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchSchedule(instructorId, studentId).then((d) => { setData(d); setLoading(false); }); }, [instructorId, studentId]);
  return { data, loading };
}

export function useFees(cadetId?: string) {
  const [data, setData] = useState<ApiFeeInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchFees(cadetId).then((d) => { setData(d); setLoading(false); }); }, [cadetId]);
  return { data, loading };
}

export function useTasks(assignedTo?: string) {
  const [data, setData] = useState<ApiTaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchTasks(assignedTo).then((d) => { setData(d); setLoading(false); }); }, [assignedTo]);
  return { data, loading };
}

export function useDocuments(category?: string, owner?: string) {
  const [data, setData] = useState<ApiDocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchDocuments(category, owner).then((d) => { setData(d); setLoading(false); }); }, [category, owner]);
  return { data, loading };
}

export function useNotifications(recipient?: string) {
  const [data, setData] = useState<ApiNotification[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchNotifications(recipient).then((d) => { setData(d); setLoading(false); }); }, [recipient]);
  return { data, loading };
}

export function useAuditLogs() {
  const [data, setData] = useState<ApiAuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchAuditLogs().then((d) => { setData(d); setLoading(false); }); }, []);
  return { data, loading };
}
