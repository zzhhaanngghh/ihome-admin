<template>
  <div class="container">
    <el-card shadow="hover" class="card">
      <el-divider content-position="left">
        首页广告位配置（备注：小程序会显示最新的5个广告位）
      </el-divider>

      <el-form
        ref="dynamicValidateForm"
        :model="dynamicValidateForm"
        label-width="100px"
        class="demo-dynamic"
      >
        <el-col :span="20" :offset="4">
          <el-form-item
            v-for="(domain, index) in dynamicValidateForm.domains"
            :key="domain.key"
            :label="'广告位' + index"
            :prop="'domains.' + index + '.src'"
            :rules="{
              required: true,
              message: '外链不能为空！',
              trigger: 'blur',
            }"
          >
            <el-row :gutter="10">
              <el-col :span="18">
                <el-input
                  v-model="domain.src"
                  placeholder="请输入外链"
                  clearable
                  prefix-icon="el-icon-link"
                  :style="{ width: '100%' }"
                >
                  <div slot="append">
                    <el-upload
                      ref="imageUrl"
                      :file-list="imageUrlfileList"
                      action="imageUrl"
                      :before-upload="imageUrlBeforeUpload"
                      name="file"
                      :http-request="uploadImage"
                      :show-file-list="false"
                      :data="domain"
                    >
                      <el-button
                        size="small"
                        type="primary"
                        icon="el-icon-upload"
                      >
                        点击上传
                      </el-button>
                    </el-upload>
                  </div>
                </el-input>
              </el-col>
              <el-col :span="4">
                <el-button @click.prevent="removeDomain(domain)">
                  删除
                </el-button>
              </el-col>
            </el-row>
          </el-form-item>
        </el-col>
        <el-col :span="12" :offset="8">
          <el-form-item>
            <el-button
              type="primary"
              @click="submitForm('dynamicValidateForm')"
            >
              提交
            </el-button>

            <el-button @click="addAD">新增广告</el-button>
            <el-button @click="resetForm('dynamicValidateForm')">
              重置
            </el-button>
          </el-form-item>
        </el-col>
      </el-form>
    </el-card>
  </div>
</template>
<script>
  import { addConstant, getByType } from '@/api/tag'
  import { upload } from '@/api/upload'
  import { uuid } from '@/utils/index'

  import _ from 'lodash'
  export default {
    name: 'Ad',
    data() {
      return {
        dynamicValidateForm: {
          domains: [
            {
              src: '',
              pixId: '',
              key: Date.now(),
            },
          ],
        },
        imageUrlfileList: [],
      }
    },
    created() {},
    mounted() {},
    methods: {
      imageUrlBeforeUpload(file) {
        let isRightSize = file.size / 1024 / 1024 < 2
        if (!isRightSize) {
          this.$message.error('文件大小超过 2MB')
        }
        return isRightSize
      },
      async uploadImage(param) {
        const formData = new FormData()
        formData.append('fileType', 1)
        formData.append('file', param.file)
        const { data } = await upload(formData)
        if (data.message === '成功') {
          this.$baseMessage('上传成功', 'success')
        }
        let key = param.data.key
        let list = _.cloneDeep(this.dynamicValidateForm.domains)
        let item = list.find((l) => l.key == key)
        item.pixId = data.body.fileId
        list = list.filter((l) => l.key !== key)
        list.push(item)
        this.dynamicValidateForm.domains = list
        console.log(
          '%c [ this.dynamicValidateForm.domains ]-128',
          'font-size:13px; background:pink; color:#bf2c9f;',
          this.dynamicValidateForm.domains
        )
      },
      submitForm(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let list = _.cloneDeep(this.dynamicValidateForm.domains)
            for (let index = 0; index < list.length; index++) {
              let item = {}
              item.constantId = uuid(32)
              item.constantType = 3
              item.constantValue = JSON.stringify(list[index])
              await addConstant(item)
            }
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      resetForm(formName) {
        this.$refs[formName].resetFields()
      },
      removeDomain(item) {
        var index = this.dynamicValidateForm.domains.indexOf(item)
        if (index !== -1) {
          this.dynamicValidateForm.domains.splice(index, 1)
        }
      },
      addAD() {
        this.dynamicValidateForm.domains.push({
          src: '',
          key: Date.now(),
          pixId: '',
        })
      },
    },
  }
</script>
<style lang="scss" scoped>
  .container {
    display: flex;
    flex-direction: column;
  }
  .row-bg {
    padding: 10px 0;
    background-color: #f9fafc;
  }
  .card {
    border-radius: 20px;
    transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
  }
</style>
