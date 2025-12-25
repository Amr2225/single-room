import { useState } from "react";

// API Service
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDecision } from "@/apiService/decisions";

// Form
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

// Types
import { CreateDecisionSchema, ICreateDecisionDto } from "@repo/shared-types";
import { zodResolver } from "@hookform/resolvers/zod";

// Components
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldContent } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
  InputGroupText,
} from "@/components/ui/input-group";
import { Input } from "@/components/ui/input";

// Icons
import { PlusIcon } from "lucide-react";
import { useDepartmentsStore } from "@/store/departments";

export default function AddDecision() {
  const [open, setOpen] = useState(false);
  const selectedDepartment = useDepartmentsStore((state) => state.selectedDepartment);

  const queryClient = useQueryClient();

  const { mutate: createDecisionMutation } = useMutation({
    mutationKey: ["create-decisions"],
    mutationFn: (data: ICreateDecisionDto) => createDecision(data),
    onSuccess: () => {
      toast.success("Decision created successfully");
      queryClient.invalidateQueries({ queryKey: ["decisions"] });
      setOpen(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const form = useForm<Omit<ICreateDecisionDto, "department_id">>({
    resolver: zodResolver(CreateDecisionSchema.omit({ department_id: true })),
    defaultValues: {
      decision: "",
      description: "",
    },
  });

  const handleSubmit = (data: Omit<ICreateDecisionDto, "department_id">) => {
    console.log("handldesubmit data", data);
    createDecisionMutation({ ...data, department_id: selectedDepartment?.id ?? "" });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon className='size-4' />
          Add Decision
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Decision</DialogTitle>
          <DialogDescription>Add a new decision to your list.</DialogDescription>
        </DialogHeader>
        <form id='add-decision-form' onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            <Controller
              name='decision'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldContent>
                    <FieldLabel htmlFor='add-decision-form-decision'>Decision</FieldLabel>
                    <Input {...field} id='add-decision-form-decision' />
                  </FieldContent>
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name='description'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldContent>
                    <FieldLabel htmlFor='add-decision-form-description'>Description</FieldLabel>
                    <InputGroup>
                      <InputGroupTextarea
                        {...field}
                        id='add-decision-form-description'
                        placeholder='Description'
                        rows={4}
                        className='min-h-24 resize-none'
                        aria-invalid={fieldState.invalid}
                      />
                      <InputGroupAddon align='block-end'>
                        <InputGroupText className='tabular-nums'>
                          {field.value?.length ?? 0}/100 characters
                        </InputGroupText>
                      </InputGroupAddon>

                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </InputGroup>
                  </FieldContent>
                </Field>
              )}
            />
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button type='submit' form='add-decision-form'>
            Add Decision
          </Button>
          <Button type='button' variant='outline' onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
