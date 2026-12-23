export const WHATSAPP_NUMBER = '5532984019757';
export const EMAIL = 'contato.pedropaivaf@outlook.com';
export const LINKEDIN = 'https://www.linkedin.com/in/pedropaivaf/';
export const GITHUB = 'https://github.com/pedropaivaf';
export const INSTAGRAM = 'https://www.instagram.com/pedro_paiva_ferreira/';

/** Link do WhatsApp com a mensagem já escrita. */
export const wa = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WA_DEFAULT = wa('Olá Pedro! Quero conversar sobre um sistema para o meu negócio.');

/** Número como aparece escrito para as pessoas. */
export const WHATSAPP_LABEL = '(32) 98401-9757';

/** Opções do formulário de contato. */
export const needs = [
  'Automatizar uma tarefa repetitiva',
  'Sistema para controlar meu negócio',
  'Agendamento ou reservas online',
  'Site para a minha empresa',
  'Ainda não sei, quero conversar',
];
