import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { placeOrder } from '../../store/actions/orderActions';

const schema = yup.object().shape({
  productId: yup.string().required('Product ID is required'),
  quantity: yup.number().positive('Quantity must be positive').required('Quantity is required'),
  customerName: yup.string().required('Customer name is required'),
  address: yup.string().required('Address is required'),
});

export const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();

  const onSubmit = async (data: { productId: string; quantity: number; customerName: string; address: string }) => {
    try {
      await dispatch(placeOrder(data));
      // Handle successful order placement
    } catch (error) {
      // Handle order placement error
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\