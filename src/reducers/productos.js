import type from './../type/index';

const initialState = {
  productos:[],
  error:false,
  loading:false,
  producto:false,

}

export default function(state=initialState,action){
 

  switch(action.type){


    case type.ACTUALIZAR_PRODUCTO:
 
    return {
      ...state,
      producto:false,
      productos:state.productos.filter(producto=>{
        if(producto.id== action.payload.id)
          return action.payload
        return producto
      })
    }

    break;

    case type.SELECCIONAR_PRODUCTO:
    return {
      ...state,
      producto:action.payload
    }

    case type.ELIMINAR_PRODUCTO:

    return {
      ...state,
      productos:state.productos.filter(producto=> producto.id!=action.payload)
    }
    break;
    case type.CDPE:
     return {
      ...state,
      productos:action.payload
    }

    break;



    case type.CDP:
    case type.AGREGAR_PRODUCTO:

    return {
      ...state,
      loading:true,
      error:false,
    }

    break;

    case type.CDPER:
    case type.AGREGAR_PRODUCTO_ERROR:
    return {
      ...state,
      loading:false,
      error:action.payload
    }
    case type.AGREGAR_PRODUCTO_EXITO:
    return{
      ...state,
      loading:false,
      productos: [...state.productos,action.payload]
    }

    default:
    return state;
  }


}