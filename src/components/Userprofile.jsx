import React from 'react'
import { useParams } from 'react-router-dom'
export default function UserProfile() {
const { id } = useParams();
const usuarios = [
 { id: 1, nombre: 'Juan' },
 { id: 2, nombre: 'Ana' },
 { id: 3, nombre: 'Pedro' }
 ]
const usuario = usuarios.find(user => user.id === parseInt(id));
return (
<div>
<h1>Este es el perfil de usuario</h1>
<p>ID de usuario: {id}</p>
{usuario ? (
<div>
<h2>Nombre: {usuario.nombre}</h2>
</div>
 ) : (
<p>Usuario no encontrado</p>
 )}
</div>
 )
}