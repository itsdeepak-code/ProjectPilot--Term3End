import { useState } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export function useUpvote(projectId, initialUpvotes = 0) {
  const { user } = useAuth();
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [loading, setLoading] = useState(false);

  const toggleUpvote = async () => {
    if (!user) {
      toast.error("You must be logged in to upvote instances!");
      return;
    }

    setLoading(true);
    // Optimistic UI Update locally
    const previousUpvotes = upvotes;
    setUpvotes(prev => prev + 1);

    try {
      // Direct raw query to increment standard integer. 
      // Supabase recommends RPCs but directly overriding locally calculated values works too for MVP.
      const { data, error } = await supabase
        .from('projects')
        .update({ upvotes: previousUpvotes + 1 })
        .eq('id', projectId)
        .select();

      if (error) throw error;
      
      toast.success("Project Upvoted! 🔥", { icon: '🔥' });

    } catch (err) {
      // Rollback Optimistic count
      setUpvotes(previousUpvotes);
      toast.error(`Error upvoting: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return { upvotes, toggleUpvote, loading };
}
