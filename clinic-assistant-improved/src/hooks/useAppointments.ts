import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface Appointment {
  id: string;
  patient_id: string;
  service_id: string | null;
  appointment_date: string;
  appointment_time: string;
  duration_minutes: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
  notes: string | null;
  created_at: string;
  updated_at: string;
  patients?: {
    full_name: string;
    email: string | null;
    phone: string | null;
  };
  services?: {
    name: string;
    duration_minutes: number;
  };
}

export interface AppointmentInput {
  patient_id: string;
  service_id?: string;
  appointment_date: string;
  appointment_time: string;
  duration_minutes?: number;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
  notes?: string;
}

// Fetch all appointments
export const useAppointments = (filters?: { date?: string; status?: string }) => {
  return useQuery({
    queryKey: ['appointments', filters],
    queryFn: async () => {
      let query = supabase
        .from('appointments')
        .select(`
          *,
          patients (
            full_name,
            email,
            phone
          ),
          services (
            name,
            duration_minutes
          )
        `)
        .order('appointment_date', { ascending: true })
        .order('appointment_time', { ascending: true });

      if (filters?.date) {
        query = query.eq('appointment_date', filters.date);
      }

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data as Appointment[];
    },
  });
};

// Fetch single appointment
export const useAppointment = (id: string | undefined) => {
  return useQuery({
    queryKey: ['appointment', id],
    queryFn: async () => {
      if (!id) return null;

      const { data, error } = await supabase
        .from('appointments')
        .select(`
          *,
          patients (
            full_name,
            email,
            phone
          ),
          services (
            name,
            duration_minutes
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      return data as Appointment;
    },
    enabled: !!id,
  });
};

// Fetch today's appointments
export const useTodayAppointments = () => {
  return useQuery({
    queryKey: ['appointments', 'today'],
    queryFn: async () => {
      const today = new Date().toISOString().split('T')[0];

      const { data, error } = await supabase
        .from('appointments')
        .select(`
          *,
          patients (
            full_name,
            email,
            phone
          ),
          services (
            name,
            duration_minutes
          )
        `)
        .eq('appointment_date', today)
        .order('appointment_time', { ascending: true });

      if (error) throw error;
      return data as Appointment[];
    },
  });
};

// Create appointment
export const useCreateAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (appointment: AppointmentInput) => {
      // Check for conflicts
      const { data: conflicts } = await supabase
        .from('appointments')
        .select('*')
        .eq('appointment_date', appointment.appointment_date)
        .eq('appointment_time', appointment.appointment_time)
        .neq('status', 'cancelled');

      if (conflicts && conflicts.length > 0) {
        throw new Error('Já existe um agendamento neste horário');
      }

      const { data, error } = await supabase
        .from('appointments')
        .insert([appointment])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      toast.success('Agendamento criado com sucesso!');
    },
    onError: (error: any) => {
      toast.error(`Erro ao criar agendamento: ${error.message}`);
    },
  });
};

// Update appointment
export const useUpdateAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...appointment }: AppointmentInput & { id: string }) => {
      const { data, error } = await supabase
        .from('appointments')
        .update(appointment)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      queryClient.invalidateQueries({ queryKey: ['appointment', variables.id] });
      toast.success('Agendamento atualizado com sucesso!');
    },
    onError: (error: any) => {
      toast.error(`Erro ao atualizar agendamento: ${error.message}`);
    },
  });
};

// Cancel appointment
export const useCancelAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('appointments')
        .update({ status: 'cancelled' })
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      toast.success('Agendamento cancelado com sucesso!');
    },
    onError: (error: any) => {
      toast.error(`Erro ao cancelar agendamento: ${error.message}`);
    },
  });
};

// Get appointment statistics
export const useAppointmentStats = () => {
  return useQuery({
    queryKey: ['appointments', 'stats'],
    queryFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      const firstDayOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        .toISOString()
        .split('T')[0];

      const { data: todayData } = await supabase
        .from('appointments')
        .select('id, status')
        .eq('appointment_date', today);

      const { data: monthData } = await supabase
        .from('appointments')
        .select('id')
        .gte('appointment_date', firstDayOfMonth);

      return {
        today: todayData?.length || 0,
        todayPending: todayData?.filter(a => a.status === 'pending').length || 0,
        thisMonth: monthData?.length || 0,
      };
    },
  });
};
