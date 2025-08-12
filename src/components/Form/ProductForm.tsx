import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { createProduct } from '../../store/actions/productActions';

const schema = yup.object().shape({
  name: yup.string().required('Product name is required'),
  price: yup.number().positive('Price must be positive').required('Price is required'),
  description: yup.string().optional(),
});

export const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();

  const onSubmit = async (data: { name: string; price: number; description?: string }) => {
    try {
      await dispatch(createProduct(data));
      // Handle successful product creation
    } catch (error) {
      // Handle product creation error
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\