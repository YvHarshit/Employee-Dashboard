type ModalProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>> ;
  onDelete: () => void;
};

export default function Modal({isOpen, setIsOpen}: ModalProps) {
return (
    <div onClick={() => setIsOpen(false)}
         className={`fixed inset-0 bg-black/50 flex items-center justify-center ${isOpen ? '' : 'hidden'}`}>

      <div onClick ={(e) => e.stopPropagation()} 
          className="bg-white p-6 rounded-lg shadow-lg">

        <h3 className="text-lg font-bold mb-2"> Confirm Delete </h3>

        <p> Are you sure you want to delete employee ? </p>

        <div className="flex gap-3 mt-4">
          <button className="px-4 py-2 border rounded" onClick ={() => setIsOpen(false)}>
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-red-500 text-white rounded" 
            
            onClick ={() => {
              setIsOpen(false) ;}
            }
             >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}