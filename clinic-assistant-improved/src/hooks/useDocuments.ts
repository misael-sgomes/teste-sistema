import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface Document {
  id: string;
  patient_id: string;
  file_name: string;
  file_type: string | null;
  file_size: number | null;
  file_url: string;
  document_type: 'medical_record' | 'exam' | 'prescription' | 'image' | 'lab_result' | 'other' | null;
  description: string | null;
  uploaded_at: string;
  uploaded_by: string | null;
  patients?: {
    full_name: string;
  };
}

export interface DocumentInput {
  patient_id: string;
  file_name: string;
  file_type?: string;
  file_size?: number;
  file_url: string;
  document_type?: 'medical_record' | 'exam' | 'prescription' | 'image' | 'lab_result' | 'other';
  description?: string;
}

const BUCKET_NAME = 'patient-documents';

// Fetch documents for a patient
export const usePatientDocuments = (patientId: string | undefined) => {
  return useQuery({
    queryKey: ['documents', 'patient', patientId],
    queryFn: async () => {
      if (!patientId) return [];

      const { data, error } = await supabase
        .from('documents')
        .select(`
          *,
          patients (
            full_name
          )
        `)
        .eq('patient_id', patientId)
        .order('uploaded_at', { ascending: false });

      if (error) throw error;
      return data as Document[];
    },
    enabled: !!patientId,
  });
};

// Fetch all documents
export const useDocuments = () => {
  return useQuery({
    queryKey: ['documents'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('documents')
        .select(`
          *,
          patients (
            full_name
          )
        `)
        .order('uploaded_at', { ascending: false });

      if (error) throw error;
      return data as Document[];
    },
  });
};

// Upload file to storage
export const useUploadFile = () => {
  return useMutation({
    mutationFn: async (file: File) => {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = fileName;

      const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) throw error;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(filePath);

      return {
        path: data.path,
        publicUrl,
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
      };
    },
    onError: (error: any) => {
      toast.error(`Erro ao fazer upload: ${error.message}`);
    },
  });
};

// Create document record
export const useCreateDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (document: DocumentInput) => {
      const { data, error } = await supabase
        .from('documents')
        .insert([document])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      toast.success('Documento adicionado com sucesso!');
    },
    onError: (error: any) => {
      toast.error(`Erro ao adicionar documento: ${error.message}`);
    },
  });
};

// Upload and create document (combined operation)
export const useUploadDocument = () => {
  const uploadFile = useUploadFile();
  const createDocument = useCreateDocument();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      file,
      patientId,
      documentType,
      description,
    }: {
      file: File;
      patientId: string;
      documentType?: 'medical_record' | 'exam' | 'prescription' | 'image' | 'lab_result' | 'other';
      description?: string;
    }) => {
      // First upload the file
      const uploadResult = await uploadFile.mutateAsync(file);

      // Then create the document record
      const documentData: DocumentInput = {
        patient_id: patientId,
        file_name: uploadResult.fileName,
        file_type: uploadResult.fileType,
        file_size: uploadResult.fileSize,
        file_url: uploadResult.publicUrl,
        document_type: documentType,
        description,
      };

      return await createDocument.mutateAsync(documentData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      toast.success('Documento enviado com sucesso!');
    },
    onError: (error: any) => {
      toast.error(`Erro ao enviar documento: ${error.message}`);
    },
  });
};

// Delete document
export const useDeleteDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      // First get the document to find the file path
      const { data: document } = await supabase
        .from('documents')
        .select('file_url')
        .eq('id', id)
        .single();

      if (document?.file_url) {
        // Extract file path from URL
        const urlParts = document.file_url.split('/');
        const filePath = urlParts[urlParts.length - 1];

        // Delete from storage
        await supabase.storage
          .from(BUCKET_NAME)
          .remove([filePath]);
      }

      // Delete from database
      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      toast.success('Documento removido com sucesso!');
    },
    onError: (error: any) => {
      toast.error(`Erro ao remover documento: ${error.message}`);
    },
  });
};

// Download document
export const useDownloadDocument = () => {
  return useMutation({
    mutationFn: async (fileUrl: string) => {
      // Open in new tab
      window.open(fileUrl, '_blank');
    },
    onError: (error: any) => {
      toast.error(`Erro ao baixar documento: ${error.message}`);
    },
  });
};

// Get document statistics
export const useDocumentStats = () => {
  return useQuery({
    queryKey: ['documents', 'stats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('documents')
        .select('id, file_size');

      if (error) throw error;

      const totalCount = data.length;
      const totalSize = data.reduce((sum, doc) => sum + (doc.file_size || 0), 0);

      return {
        totalCount,
        totalSize,
        totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2),
      };
    },
  });
};
