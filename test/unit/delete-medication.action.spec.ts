import { DeleteMedicationAction } from '@common/domains/medications/actions/delete-medication.action';
import { EnsureMedicationOwnerAction } from '@common/domains/medications/actions/ensure-medication-owner.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

describe('DeleteMedicationAction', () => {
  const action = new DeleteMedicationAction(new EnsureMedicationOwnerAction());

  const medicationOf = (userId: number) => {
    const softRemove = jest.fn().mockResolvedValue(undefined);
    const medication = Object.assign(new Medication(), {
      id: 1,
      user_id: userId,
      softRemove,
    });

    return { medication, softRemove };
  };

  it("should soft delete the owner's medication", async () => {
    const { medication, softRemove } = medicationOf(1);

    await action.execute(1, medication);

    expect(softRemove).toHaveBeenCalled();
  });

  it("should not delete another user's medication", async () => {
    const { medication, softRemove } = medicationOf(1);

    await expect(action.execute(2, medication)).rejects.toThrow(
      ModelNotFoundException,
    );
    expect(softRemove).not.toHaveBeenCalled();
  });
});
