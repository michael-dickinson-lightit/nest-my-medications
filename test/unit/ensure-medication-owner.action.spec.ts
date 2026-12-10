import { EnsureMedicationOwnerAction } from '@common/domains/medications/actions/ensure-medication-owner.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

const medicationOf = (userId: number): Medication =>
  Object.assign(new Medication(), { id: 1, user_id: userId });

describe('EnsureMedicationOwnerAction', () => {
  const action = new EnsureMedicationOwnerAction();

  it('should allow the owner', () => {
    expect(() => action.execute(1, medicationOf(1))).not.toThrow();
  });

  it("should answer 404 for another user's medication", () => {
    expect(() => action.execute(2, medicationOf(1))).toThrow(
      ModelNotFoundException,
    );
  });
});
