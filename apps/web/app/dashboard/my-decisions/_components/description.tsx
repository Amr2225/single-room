import { useCallback, useEffect, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupText,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";

import { SaveIcon, X } from "lucide-react";

export default function Description({ dataDescription }: { dataDescription: string }) {
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(dataDescription);

  const handleShortcut = useCallback((event: KeyboardEvent) => {
    if (event.ctrlKey && event.key === "Enter") {
      // TODO: handle saving the description
      // handleSave();
      setIsEditing(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("keydown", handleShortcut);
    };
  }, [handleShortcut]);

  // TODO: implement handleSavingMethod
  // const handleSave = () => {}

  return (
    <Card className='gap-2'>
      <CardHeader className='mb-0 pb-0'>
        <CardTitle>Description</CardTitle>
      </CardHeader>
      <CardContent className='pt-0 mt-0'>
        {isEditing ? (
          <InputGroup className='bg-white rounded-md'>
            <InputGroupTextarea
              placeholder='Description'
              rows={4}
              className='min-h-24 resize-none p-5'
              value={description}
              autoFocus
              onChange={(e) =>
                setDescription(e.target.value.length < 100 ? e.target.value : description)
              }
            />
            <InputGroupAddon align='block-end' className='flex items-center justify-between'>
              <InputGroupText className='tabular-nums'>
                {description?.length ?? 0}/100 characters
              </InputGroupText>
              <div>
                <Button variant='ghost' size='icon' onClick={() => setIsEditing(false)}>
                  <SaveIcon className='size-4' />
                </Button>
                <Button variant='ghost' size='icon' onClick={() => setIsEditing(false)}>
                  <X className='size-4' />
                </Button>
              </div>
            </InputGroupAddon>
          </InputGroup>
        ) : (
          <div
            className='bg-white p-5 rounded-md hover:border-ring hover:ring-ring/50 hover:ring-[3px] hover:shadow-md hover:cursor-pointer transition-all duration-100'
            onClick={() => setIsEditing(true)}
          >
            <p>{dataDescription}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
