import type from './../type/index';
import db from './../config/db';
import Swal from 'sweetalert2';


export function actualizarProductoAction(producto){
  return async(dispatch)=>{
    try{

      await db.put(`/productos/${producto.id}`,producto);
      dispatch({
        type:type.ACTUALIZAR_PRODUCTO,
        payload:producto
      });

    }
    catch(error){
      Swal.fire('Hubo un error, revise su informacion');
    }
  }
}
export function crearNuevoProductoAction(producto){
  return async (dispatch)=>{
    dispatch(agregarProducto())

    try{   

      await db.post('productos',producto);
      dispatch(agregarProductoExito(producto))

      Swal.fire('correcto','Agregado bien','success');
    }catch(error){
      dispatch(agregarProductoError(true));
      Swal.fire('error','nada bien','danger');

    }

  }
}

export function setProducto(producto){
  return async(dispatch)=>{

    dispatch(fijarProducto(producto));
  }
}
export function eliminarProductoAction(id){
  return async (dispatch)=>{
   const res = await Swal.fire({
    title: 'Eliminar',
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: `SI`,
    denyButtonText: `No`,
  }) 

   if (res.isConfirmed){

    try{

      await db.delete(`/productos/${id}`);
     dispatch(eliminarProducto(id));
    }

    catch(error){
      Swal.fire('Hubo un error, no se pudo eliminar');
    }
   }

 };
}
export function obtenerProductosAction(){
  return async (dispatch)=>{

    dispatch(descargarProductos());
    try{
      const respuesta = await db.get('/productos');
      dispatch(descargaProductosExito(respuesta.data));



    }catch(error){
      dispatch(descargaProductosError());
    }
  }
}

 
const eliminarProducto=(id)=>({
  type:type.ELIMINAR_PRODUCTO,
  payload:id
})

const descargaProductosError=()=>{
  return {
    type:type.CPDER,
    payload:true,
  }

}

const fijarProducto=(producto)=>({
  type:type.SELECCIONAR_PRODUCTO,
  payload:producto
});

const descargaProductosExito =(productos)=>({
  type:type.CDPE,
  payload:productos
})

const descargarProductos= ()=>({
  type: type.CDP,
  payload:true
})

const agregarProducto = ()=>({
  type:type.AGREGAR_PRODUCTO
})

const agregarProductoExito = producto =>({
  type:type.AGREGAR_PRODUCTO_EXITO,
  payload:producto
})


const agregarProductoError = estado =>({
  type:type.AGREGAR_PRODUCTO_ERROR,
  payload:estado
})