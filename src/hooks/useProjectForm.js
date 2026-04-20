import { useState } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';

export function useProjectForm() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submitProject = async (formData, imageFile) => {
    setLoading(true);
    setError(null);
    let imageUrl = null;

    try {
      if (!user) {
        throw new Error("You must be logged in to create a project.");
      }

      // Handle Image Upload if a file is provided
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError, data: uploadData } = await supabase.storage
          .from('project-images')
          .upload(filePath, imageFile, { upsert: false });

        if (uploadError) {
          throw new Error(`Image upload failed: ${uploadError.message}`);
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('project-images')
          .getPublicUrl(filePath);
          
        imageUrl = publicUrl;
      }

      // Save Project Details to the Database
      const { data, error: insertError } = await supabase
        .from('projects')
        .insert([
          {
            user_id: user.id,
            title: formData.title,
            tagline: formData.tagline,
            description: formData.description,
            target_audience: formData.target_audience,
            image_url: imageUrl,
          }
        ])
        .select();

      if (insertError) {
        throw new Error(`Failed to save project: ${insertError.message}`);
      }

      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { submitProject, loading, error };
}
