# Hosted lexical resource delivery v0.1

This server runtime supports generation-pinned Google Cloud Storage delivery for OEWN 2025 and AlbaNet. Activation requires a separate owner approval after merge. An absent or incomplete GCS configuration leaves the optional source unavailable. The existing local file path takes precedence when supplied, and each existing loader still verifies the bytes before use.

## Artifacts and attribution

Use the existing bucket `oi-albanian-studio-9091923245-2991d-asia-east1` in project `studio-9091923245-2991d`. The object names below are proposed destinations. Record each object generation from authorized provisioning or verified reuse.

| Source | Proposed object name | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| Open English WordNet 2025 JSON | `open-instrument/oewn/2025-7d749f6e2c39e6970e4997839dcf6e42fd281f3c2fae0171d2192bae8cfa4b51.zip` | 9,986,555 | `7d749f6e2c39e6970e4997839dcf6e42fd281f3c2fae0171d2192bae8cfa4b51` |
| AlbaNet via Open Multilingual Wordnet | `open-instrument/albanet/406bf83b-5a3c72ec0681fdd1b217c134b04fcb7a03b595163111dc06ce7f9333f70d1ba4.tab` | 932,373 | `5a3c72ec0681fdd1b217c134b04fcb7a03b595163111dc06ce7f9333f70d1ba4` |

Keep an attribution notice alongside each provisioned artifact and with any redistribution or displayed source extracts as applicable. Identify the Open English WordNet team and preserve the underlying Princeton WordNet notice for OEWN 2025. Identify Albanet/FjalNet, distributed through Open Multilingual Wordnet at revision `406bf83b3c507a3d1f26e88252d5d66893fd36bf`, and preserve the source link and accompanying notice. Record any modifications to redistributed data. The pinned bytes are the original retained artifacts. [OEWN license (CC BY 4.0)](https://github.com/globalwordnet/english-wordnet/blob/main/LICENSE.md) · [AlbaNet notice (CC BY 3.0)](https://github.com/omwn/omw-data/blob/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/als/LICENSE)

## Activation after separate approval

1. Verify the deployed Git SHA and active revision through App Hosting and Cloud Run. Record current traffic, runtime variables, and the rollback revision before provisioning. Prior inspection identified backend `linguistic-decoder` in `asia-east1`, its runtime principal `firebase-app-hosting-compute@studio-9091923245-2991d.iam.gserviceaccount.com`, and a configured, existing Kaikki object. The current effective access of this principal to the two proposed objects remains unverified.
2. Verify each candidate generation's size and SHA-256 before activation. Use a verified existing copy if available, or provision the exact retained bytes with creation preconditions to prevent accidental replacement. Keep the objects private. Check effective access for the runtime principal. The application needs `storage.objects.get` on both exact object names for generation-specific metadata and data reads. If access is missing, use an approved, resource-conditioned binding with the minimum read permission. Listing, writing, and deleting objects are outside the runtime's needs.
3. Supply the following settings at **runtime**. Use separate writable materialization directories outside the repository. Leave the corresponding legacy local path settings unset on the hosted revision so it selects GCS. Keep `OPEN_INSTRUMENT_PUBLIC_BETA_MODE=deterministic_only` and preserve Cloud Run authentication.

| Runtime variable | Value to supply after approval |
| --- | --- |
| `OPEN_INSTRUMENT_OEWN_2025_GCS_BUCKET` | Existing resource bucket |
| `OPEN_INSTRUMENT_OEWN_2025_GCS_OBJECT` | Verified OEWN object name above |
| `OPEN_INSTRUMENT_OEWN_2025_GCS_GENERATION` | Actual verified OEWN object generation |
| `OPEN_INSTRUMENT_OEWN_2025_MATERIALIZED_ROOT` | `/tmp/open-instrument/oewn-2025` |
| `OPEN_INSTRUMENT_ALBANET_GCS_BUCKET` | Existing resource bucket |
| `OPEN_INSTRUMENT_ALBANET_GCS_OBJECT` | Verified AlbaNet object name above |
| `OPEN_INSTRUMENT_ALBANET_GCS_GENERATION` | Actual verified AlbaNet object generation |
| `OPEN_INSTRUMENT_ALBANET_MATERIALIZED_ROOT` | `/tmp/open-instrument/albanet` |

An initialized process reuses its materialization result, including failures, for the same pin. After fixing a failed deployment configuration or access issue, use a fresh instance of the corrected revision.

## Costs and hosted acceptance

The two payloads add 10,918,928 bytes (about 10.41 MiB). At an illustrative Standard-storage rate of $0.02–$0.03 per GiB-month, the raw storage adds less than $0.001 per month before other charges. Verify the bucket's class and location for the applicable rate. Each process that uses both resources performs two metadata reads and two data reads for the first materialization, plus about 10.41 MiB of object payload transfer. In a regional Standard flat-namespace bucket at $0.0004 per 1,000 Class B operations, 1,000 initializations would cost about $0.0016 in those read operations. This excludes any applicable transfer and runtime charges. Cloud Run's writable filesystem consumes instance memory. Allow for the retained files and parsed indexes in the memory budget, and measure cold latency, memory, and warm reuse on the existing service before considering any sizing change. [Storage pricing](https://cloud.google.com/storage/pricing) · [Cloud Run filesystem behavior](https://docs.cloud.google.com/run/docs/container-contract#filesystem)

After approved activation, verify source SHA, revision, traffic, deterministic mode, and the configured object generations. Use the existing [public App Hosting frontend](https://linguistic-decoder--studio-9091923245-2991d.asia-east1.hosted.app/chat) and its same-origin `/api/analyze-v2` route with `providerExecution: "disabled"`. Capture HTTP status, JSON response, and execution metadata separately. Compare source locators and attribution, written Voice events, alternatives, explanations, and local Null against the retained local baseline. Check the UI renders the corresponding operation.

- `KOPSHTAR`, `QIRAXHI`, `PUNËTOR` retain their source-bound agent explanations.
- `DIJE` retains the knowledge and information alternatives.
- `NDARJE` retains separative explanations and source-only alternatives, with AlbaNet provenance.
- `BASHKËPUNIM`, `BASHKËJETESË`, `BASHKËVEPRIM` retain the joint participation explanations. Unresolved spans remain local Null.
- `xyz` returns `SOURCE_NOT_FOUND / ALBANIAN_EXACT_FORM_NOT_FOUND` with written Voice Y and no native hypothesis.

Require HTTP 200, preserved user choice with automatic interpretation selection disabled, and zero external inference. Compare one repeat of each input after materialization. The previous direct Cloud Run endpoint returned 403, so use the public frontend path to evaluate public access.

If acceptance fails, route traffic back through the authorized App Hosting rollback path to the recorded healthy revision and verify its source and traffic. Restore the prior runtime configuration, then remove only activation-specific IAM grants after confirming no serving revision uses them. Retain pinned objects for diagnosis or rollback until separately approved for removal. Verify baseline Kaikki and deterministic mode again.
