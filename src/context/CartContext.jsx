import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart,setCart] = useState(()=>{
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [isOpen,setIsOpen] = useState(false);

  useEffect(()=>{
    localStorage.setItem("cart",JSON.stringify(cart));
  },[cart]);

  const addToCart = (product)=>{
    setCart(prev=>{
      const exists = prev.find(p=>p.id===product.id);
      if(exists){
        return prev.map(p =>
          p.id===product.id
            ? {...p, qty:p.qty+1}
            : p
        );
      }
      return [...prev,{...product,qty:1}];
    });
    setIsOpen(true);
  };

  const updateQty = (id,amount)=>{
    setCart(prev =>
      prev.map(item =>
        item.id===id
          ? {...item,qty:Math.max(1,item.qty+amount)}
          : item
      )
    );
  };

  const removeItem = (id)=>{
    setCart(prev=>prev.filter(item=>item.id!==id));
  };

  const total = cart.reduce((sum,i)=>sum+i.price*i.qty,0);

  return(
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeItem,
        total,
        isOpen,
        setIsOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = ()=>useContext(CartContext);