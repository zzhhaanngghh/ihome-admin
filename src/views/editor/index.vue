<template>
  <div class="editor-container">
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="标题" prop="title">
        <el-input v-model="form.title" maxlength="20"></el-input>
      </el-form-item>
      <el-form-item label="所属模块" prop="module">
        <el-select v-model="form.module">
          <el-option label="资讯动态" value="1"></el-option>
          <el-option label="隐私权限" value="2"></el-option>
          <el-option label="产品使命" value="3"></el-option>
          <el-option label="产品价值" value="4"></el-option>
          <el-option label="产品愿景" value="5"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-show="showImg" label="图片" prop="imageUrl">
        <el-upload
          ref="imageUrl"
          :file-list="imageUrlfileList"
          action="imageUrl"
          :before-upload="imageUrlBeforeUpload"
          name="file"
          :http-request="uploadImage"
        >
          <!-- <img v-if="form.imageUrl" :src="form.imageUrl" class="pix" />
          <i v-else class="el-icon-plus"></i> -->
          <el-button size="small" type="primary" icon="el-icon-upload">
            点击上传
          </el-button>
        </el-upload>
        <!-- <el-input v-model="form.imageUrl" maxlength="20"></el-input> -->
      </el-form-item>
      <el-form-item label="内容" prop="content" class="vab-quill-content">
        <vab-quill
          v-model="form.content"
          :min-height="400"
          :options="options"
        ></vab-quill>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSee">预览效果</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </el-form-item>
    </el-form>
    <el-dialog title="预览效果" :visible.sync="dialogTableVisible">
      <div style="min-height: 60vh">
        <h1 class="news-title">{{ form.title }}</h1>
        <div class="news-content" v-html="form.content"></div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import vabQuill from '@/plugins/vabQuill'
  import { getInfo, setInfo, addRealTimeInfo } from '@/api/info'
  import { upload, download } from '@/api/upload'
  export default {
    name: 'Editor',
    components: { vabQuill },
    data() {
      return {
        showImg: false,
        options: {
          theme: 'snow',
          bounds: document.body,
          debug: 'warn',
          modules: {
            toolbar: [
              ['bold', 'italic', 'underline', 'strike'],
              [{ header: [1, 2, 3, 4, 5, 6, false] }],
              [{ size: ['small', false, 'large', 'huge'] }],
              [{ color: [] }, { background: [] }],
              ['blockquote', 'code-block'],
              [{ list: 'ordered' }, { list: 'bullet' }],
              [{ script: 'sub' }, { script: 'super' }],
              [{ indent: '-1' }, { indent: '+1' }],
              [{ align: [] }],
              [{ direction: 'rtl' }],
              [{ font: [] }],
              ['clean'],
              ['link', 'image'],
            ],
          },
          placeholder: '内容...',
          readOnly: false,
        },
        borderColor: '#dcdfe6',
        dialogTableVisible: false,
        imageUrlAction: 'https://note.zjut.club/file/download',
        imageUrlfileList: [],
        form: {
          title: '',
          module: '',
          content: '',
          imageUrl: null,
        },
        rules: {
          title: [
            {
              required: true,
              message: '请输入标题',
              trigger: 'blur',
            },
          ],
          module: [
            {
              required: true,
              message: '请选择模块',
              trigger: 'change',
            },
          ],
          content: [
            {
              required: true,
              message: '请输入内容',
              trigger: 'blur',
            },
          ],
        },
      }
    },
    watch: {
      'form.module': {
        handler(newName, oldName) {
          console.log(newName)
          if (newName == '1') {
            this.showImg = true
          } else {
            this.showImg = false
          }
        },
        immediate: true,
        deep: true,
      },
    },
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
        // formData.fileType = 1
        formData.append('fileType', 1)
        formData.append('file', param.file)
        console.log(formData)
        const { data } = await upload(formData)
        this.form.imageUrl = data.body.fileId
      },
      handleSee() {
        this.$refs['form'].validate((valid) => {
          this.$refs.form.validateField('content', (errorMsg) => {})
          if (valid) {
            this.dialogTableVisible = true
          } else {
            return false
          }
        })
      },
      handleSave() {
        this.$refs['form'].validate((valid) => {
          this.$refs.form.validateField('content', (errorMsg) => {
            // this.handleActions()
            const condition = this.form.module
            const formatData = {}
            formatData.baseId =
              'ubyybhriwczrapggaxyiporyzodanoibydlucfcmdsnbptezstotgmzgyzdnienu'
            if (condition == '1') {
              //新建资讯
              // browseCount (integer, optional): 浏览量 ,
              // context (string, optional): 内容 ,
              // imageUrl (string, optional): 图片 新增资讯时传入资源id ,
              // infoId (string, optional): 资讯id ,
              // publishDate (string, optional): 标题 ,
              // publisherId (string, optional): 发布人id ,
              // publisherName (string, optional): 发布人名称 ,
              // subTitle (string, optional): 子标题 ,
              // title (string, optional): 标题
            } else if (condition == '2') {
            } else if (condition == '3') {
              formatData.productMission = this.form.content
            } else if (condition == '4') {
              formatData.values = this.form.content
            } else if (condition == '5') {
              formatData.vision = this.form.content
            }

            //设置使命，价值观 愿景等
            if (condition == '3' || condition == '4' || condition == '5') {
              setInfo(formatData).then((res) => {
                console.log(res)
                this.$notify({
                  title: 'Success',
                  message: 'Created Successfully',
                  type: 'success',
                  duration: 2000,
                })
              })
            }
            console.log(this.form)
            this.borderColor = '#dcdfe6'
            if (errorMsg) {
              this.borderColor = '#F56C6C'
            }
          })
          if (valid) {
            this.$baseMessage('submit!', 'success')
          } else {
            return false
          }
        })
      },
    },
  }
</script>
<style lang="scss" scoped>
  .editor-container {
    .news {
      &-title {
        text-align: center;
      }

      &-content {
        ::v-deep {
          p {
            line-height: 30px;

            img {
              display: block;
              margin-right: auto;
              margin-left: auto;
            }
          }
        }
      }
    }

    .vab-quill-content {
      ::v-deep {
        .el-form-item__content {
          line-height: normal;
        }
      }
    }
  }
</style>
