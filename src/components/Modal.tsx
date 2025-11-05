import { JSX, useState } from 'react';
import { X } from 'lucide-react';
import { Button } from 'src/core/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from 'src/core/ui/dialog';
import { ModalProps } from 'src/types/Modal.types';
import { Placeholder, withDatasourceCheck } from '@sitecore-content-sdk/nextjs';
import { Text } from '@sitecore-content-sdk/nextjs';

const Modal = ({ fields, params, rendering }: ModalProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const placeholderKey = `modal-${params.DynamicPlaceholderId}`; //dynamic placeholder key using the ID from params

  const handleOpen = () => {
    setIsOpen(true);
  };

  return (
    <div className="my-8 w-full">
      <Button onClick={handleOpen}>
        <Text field={fields.ButtonText} />
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[600px] bg-background">
          <DialogHeader className="flex flex-row items-center justify-between gap-3 relative">
            <DialogTitle className="pr-6 text-primary">
              <Text field={fields.Title} />
            </DialogTitle>
            <DialogClose className="absolute right-0 -top-1 rounded-full opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 active:ring-2 active:ring-ring active:bg-gray-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DialogClose>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            <Placeholder name={placeholderKey} rendering={rendering} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default withDatasourceCheck()<ModalProps>(Modal);
