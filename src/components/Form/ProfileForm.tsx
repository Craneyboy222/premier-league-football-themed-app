import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { updateProfile } from '../../store/actions/profileActions';

const schema = yup.object().shape({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  favoriteTeam: yup.number().required('Favorite team is required'),
});

export const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();

  const onSubmit = async (data: { username: string; email: string; favoriteTeam: number }) => {
    try {
      await dispatch(updateProfile(data));
      // Handle successful profile update
    } catch (error) {
      // Handle profile update error
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\