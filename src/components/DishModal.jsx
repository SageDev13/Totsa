import { AnimatePresence, motion } from "framer-motion";
import Photo from "./Photo.jsx";
import { dishPhoto } from "../lib/dishPhoto.js";
import { som } from "../lib/format.js";
import { useCart } from "../context/CartContext.jsx";
import { useUI } from "../context/UIContext.jsx";

export default function DishModal({ item, restaurant, onClose }) {
  const { add, setQty, qtyOf } = useCart();
  const { t } = useUI();
  const qty = item ? qtyOf(restaurant.id, item.id) : 0;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="dish-modal"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="dish-modal__x" onClick={onClose}>×</button>

            {/* photo with rising "steam" so it reads hot & fresh */}
            <div className="dish-modal__media">
              <Photo src={dishPhoto(item, 800)} color={restaurant.color} emoji={item.emoji} className="dish-modal__photo" />
              <div className="dish-steam">
                <span /><span /><span /><span />
              </div>
              <span className="dish-modal__fresh">🔥 {t("dish.fresh")}</span>
            </div>

            <div className="dish-modal__body">
              <h3 className="dish-modal__name">{item.name}</h3>
              <p className="dish-modal__desc">{item.desc}</p>
              <div className="dish-modal__row">
                <span className="dish-modal__price">{som(item.price)}</span>
                {qty === 0 ? (
                  <button className="btn-grad" onClick={() => add(restaurant, item)}>
                    {t("add")}
                  </button>
                ) : (
                  <div className="d-flex align-items-center gap-2">
                    <button className="qtybtn" onClick={() => setQty(restaurant.id + ":" + item.id, qty - 1)}>−</button>
                    <span style={{ fontWeight: 700, minWidth: 18, textAlign: "center" }}>{qty}</span>
                    <button className="qtybtn" onClick={() => add(restaurant, item)}>+</button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
